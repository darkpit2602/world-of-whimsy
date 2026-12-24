// Allies stay out of the ME system (Juliet, 2026-12-22: "can we make it so allies cant go in our ME system
// specifically?"). Party claims let allies use every block (FTB Chunks block_interact / block_edit "allies"), and AE2 on
// 1.21.1 has no security terminal, so this script draws the line for AE2 alone, for every party's claims:
// - In a chunk claimed by a player or party team, only that team's members (owner, officers, members) can right-click
//   or break AE2 machines and cable-bus parts (terminals, interfaces, pattern providers, drives, ME chests, controllers,
//   IO ports, ...), and the same for the AE2 addons in the pack. Allies and everyone else get a short gray message.
// - Everything else in the claim works for allies as before. Unclaimed chunks and server-team claims are untouched.
// - Only blocks with a block entity count, so sky stone, quartz and other decor blocks stay normal; the sky stone
//   chests are plain chests, not the ME network, and stay open to allies.
// - Wireless terminals: a terminal already linked works from anywhere (that isn't a block click), so an ally who linked
//   one to this network before keeps access until it's unlinked (break and replace the wireless access point, or the
//   network's security changes); new links need a right-click on the access point, which allies can't do any more.
// - Hoppers, pipes and other automation aren't players and aren't touched; neither are fake players (deployers etc.).
// - Players in FTB Chunks' admin bypass mode (/ftbchunks admin bypass_protection) are let through.
// - Claims whose owner set FTB Chunks' block mode to "public" are open to everyone, AE2 included (rain, 2026-12-23):
//   "block interact" decides right-clicks, "block edit" decides breaking.
// Any error inside the check lets the action through (and logs it), so a broken API can never lock members out.
const ANME_MODS = ['ae2', 'appflux', 'arseng', 'ae2wtlib', 'appmek', 'appex', 'applied_oritech', 'megacells',
  'advanced_ae']
const ANME_OPEN = ['ae2:sky_stone_chest', 'ae2:smooth_sky_stone_chest']
const ANME_MSG_COOLDOWN_MS = 2000

let anmeApi = null
let anmeChunkDimPos = null
let anmeFakePlayer = null
let anmeProps = null
try {
  anmeApi = Java.loadClass('dev.ftb.mods.ftbchunks.api.FTBChunksAPI')
  anmeChunkDimPos = Java.loadClass('dev.ftb.mods.ftblibrary.math.ChunkDimPos')
  anmeFakePlayer = Java.loadClass('net.neoforged.neoforge.common.util.FakePlayer')
  anmeProps = Java.loadClass('dev.ftb.mods.ftbchunks.api.FTBChunksProperties')
  console.info('[ally_no_me] ready: AE2 blocks in claims are for party members only')
} catch (x) {
  anmeApi = null
  console.warn('[ally_no_me] FTB Chunks API not found, allies are not kept out of AE2: ' + x)
}

const anmeLastMsg = new Map() // player uuid -> time of the last message

function anmeIsMeBlock(block) {
  const id = String(block.id)
  const ns = id.split(':')[0]
  if (ANME_MODS.indexOf(ns) < 0 || ANME_OPEN.indexOf(id) >= 0) return false
  return block.entity != null
}

// True when this player must be kept out of this AE2 block.
function anmeBlocked(player, block, breaking) {
  if (anmeApi == null || player == null || !anmeIsMeBlock(block)) return false
  return anmeOutsider(player, block, breaking)
}

// True when the block is in a player or party claim and the player isn't a member of that team.
function anmePublic(team, breaking) {
  try {
    return String(team.getProperty(breaking ? anmeProps.BLOCK_EDIT_MODE : anmeProps.BLOCK_INTERACT_MODE))
      .toLowerCase() == 'public'
  } catch (x) {
    console.warn('[ally_no_me] could not read the claim mode, treating it as not public: ' + x)
    return false
  }
}

function anmeOutsider(player, block, breaking) {
  if (player instanceof anmeFakePlayer) return false
  const api = anmeApi.api()
  if (!api.isManagerLoaded()) return false
  const manager = api.getManager()
  const uuid = player.uuid
  if (manager.getBypassProtection(uuid)) return false
  const chunk = manager.getChunk(new anmeChunkDimPos(block.level, block.pos))
  if (chunk == null) return false
  const data = chunk.getTeamData()
  if (data == null || data.getTeam().isServerTeam()) return false
  if (data.isTeamMember(uuid)) return false
  return !anmePublic(data.getTeam(), breaking)
}

function anmeTell(player, what) {
  const key = String(player.uuid)
  const now = Date.now()
  const last = anmeLastMsg.get(key)
  if (last != null && now - last < ANME_MSG_COOLDOWN_MS) return
  anmeLastMsg.set(key, now)
  player.tell(Text.gray('Only members of the party that claimed this land can ' + what + ' its ME system.'))
}

BlockEvents.rightClicked(event => {
  try {
    if (!anmeBlocked(event.player, event.block, false)) return
  } catch (x) {
    console.warn('[ally_no_me] check failed, allowing: ' + x)
    return
  }
  anmeTell(event.player, 'use')
  event.cancel()
})

BlockEvents.broken(event => {
  try {
    if (!anmeBlocked(event.player, event.block, true)) return
  } catch (x) {
    console.warn('[ally_no_me] check failed, allowing: ' + x)
    return
  }
  anmeTell(event.player, 'break')
  event.cancel()
})

PlayerEvents.loggedOut(event => {
  anmeLastMsg.delete(String(event.player.uuid))
})
