// Just Dire Things, made safe for a shared server (docs/balance/just-dire-things-safety-2026-12.md).

// The Block Swapper moves any creature out of claims and across dimensions, so it can't be crafted.
// Swappers already made keep working.
ServerEvents.recipes(event => {
  event.remove({ output: 'justdirethings:blockswappert1' })
  event.remove({ output: 'justdirethings:blockswappert2' })
})

// The Creature Catcher:
// - can't catch a creature standing on claimed land (a player's, party's or server team's) unless the thrower is a
//   member or an ally of that claim. FTB Chunks' admin bypass is let through. The empty catcher drops back.
// - catches a creature once. The mod leaves it in the world for two ticks, long enough for a second catcher to save
//   it again (a chested donkey became two) or for it to die and drop what the catcher also holds. It is removed at the
//   end of the tick that caught it.
// Any error inside the claim check lets the catch through (and logs it), as in ally_no_me.js.
const JDTC_CATCHER = 'justdirethings:creaturecatcher'
const JDTC_ENTITY = Java.loadClass('com.direwolf20.justdirethings.common.entities.CreatureCatcherEntity')
const JDTC_ITEM = Java.loadClass('com.direwolf20.justdirethings.common.items.CreatureCatcher')
const JDTC_ENTITY_HIT = Java.loadClass('net.minecraft.world.phys.EntityHitResult')
const JDTC_MOB = Java.loadClass('net.minecraft.world.entity.Mob')
const JDTC_CHUNKS = Java.loadClass('dev.ftb.mods.ftbchunks.api.FTBChunksAPI')
const JDTC_CHUNK_POS = Java.loadClass('dev.ftb.mods.ftblibrary.math.ChunkDimPos')

const jdtcCaught = new Map() // creature uuid -> {mob, catcher}, until the end of the tick

// Rhino redeclares a const inside a try on its second run, so the check is a function of its own.
function jdtcClaimAllows(thrower, mob) {
  const api = JDTC_CHUNKS.api()
  if (!api.isManagerLoaded()) return true
  const manager = api.getManager()
  const chunk = manager.getChunk(new JDTC_CHUNK_POS(mob.level, mob.blockPosition()))
  if (chunk == null) return true
  if (thrower == null) return false
  const uuid = thrower.uuid
  const data = chunk.getTeamData()
  return manager.getBypassProtection(uuid) || data.isTeamMember(uuid) || data.isAlly(uuid)
}

function jdtcMayCatch(thrower, mob) {
  try {
    return jdtcClaimAllows(thrower, mob)
  } catch (x) {
    console.warn('[just_dire_things] claim check failed, allowing: ' + x)
    return true
  }
}

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.ProjectileImpactEvent', event => {
  const catcher = event.getProjectile()
  if (!(catcher instanceof JDTC_ENTITY) || catcher.level.isClientSide()) return
  const hit = event.getRayTraceResult()
  if (!(hit instanceof JDTC_ENTITY_HIT)) return
  const mob = hit.getEntity()
  // A catcher that already holds a creature is letting it out, and one that has hit is done.
  if (!(mob instanceof JDTC_MOB) || JDTC_ITEM.hasEntity(catcher.getItem())) return
  const key = String(mob.uuid)
  if (catcher.hasHitEntity() || jdtcCaught.has(key)) {
    event.setCanceled(true)
    return
  }
  const thrower = catcher.getOwner()
  if (!jdtcMayCatch(thrower, mob)) {
    event.setCanceled(true)
    catcher.spawnAtLocation(Item.of(JDTC_CATCHER))
    catcher.discard()
    if (thrower != null && thrower.isPlayer()) {
      thrower.tell(Text.gray("You can't catch creatures on land claimed by someone else."))
    }
    return
  }
  jdtcCaught.set(key, { mob: mob, catcher: catcher })
})

NativeEvents.onEvent('net.neoforged.neoforge.event.tick.ServerTickEvent$Post', event => {
  if (jdtcCaught.size == 0) return
  jdtcCaught.forEach(caught => {
    // Not every hit is a catch: the mod's deny tags refuse some creatures.
    if (!caught.catcher.hasHitEntity()) return
    if (caught.mob.isDeadOrDying()) caught.catcher.discard() // it dropped its things, so the catch is off
    else caught.mob.discard()
  })
  jdtcCaught.clear()
})
