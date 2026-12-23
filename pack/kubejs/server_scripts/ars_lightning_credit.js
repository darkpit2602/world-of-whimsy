// Ars Nouveau lightning kill credit (by levi for rain, 2026-12-22).
// Ars Nouveau 5.13.3 never uses the caster of its lightning bolt for the damage, so lightning kills gave no XP and no
//   player-only drops. The mod spawns the bolt and fires EffectResolveEvent.Post in the same step, so this script links
//   each new bolt to its own caster right there. Casters at the same spot cannot mix. When the bolt strikes a mob, it marks
//   the mob as "hit by the caster" for 100 ticks (5 s), the same as a normal hit.
// Damage, targets and Looting do not change.
// Skipped: players, tamed or owned animals, machines and turrets, and all other lightning.
// Runs only on a lightning cast or strike. No const/let inside try blocks: Rhino fails on them from the second call.
// To undo: delete this file and run "kubejs reload server-scripts".

const ALC_Bolt = Java.loadClass('com.hollingsworth.arsnouveau.common.entity.LightningEntity')
const ALC_Effect = Java.loadClass('com.hollingsworth.arsnouveau.common.spell.effect.EffectLightning')
const ALC_Living = Java.loadClass('net.minecraft.world.entity.LivingEntity')
const ALC_Player = Java.loadClass('net.minecraft.world.entity.player.Player')
const ALC_Ownable = Java.loadClass('net.minecraft.world.entity.OwnableEntity')
const ALC_AABB = Java.loadClass('net.minecraft.world.phys.AABB')
const ALC_EntityHit = Java.loadClass('net.minecraft.world.phys.EntityHitResult')
const ALC_CREDIT = 100 // ticks of kill credit, the same as a normal hit
const ALC_KEEP = 200   // longer than any bolt lives

let alcBolts = [] // { bolt (uuid text), player (uuid, or null when no player cast it), tick }
let alcTick = 0
let alcWarnings = 0
let alcLogged = 0

function alcWarn(where, x) {
  if (++alcWarnings <= 10) console.warn('[ars_lightning_credit] ' + where + ': ' + x)
}

function alcOwned(mob) {
  if (mob instanceof ALC_Ownable && mob.getOwnerUUID() != null) return true
  if (typeof mob.isTame == 'function' && mob.isTame()) return true
  if (typeof mob.isTamed == 'function' && mob.isTamed()) return true
  return typeof mob.getOwnerUUID == 'function' && mob.getOwnerUUID() != null
}

// The game copies the mob's age (tickCount) into the timer, so the age is 100 for this one call and then goes back.
function alcCredit(mob, caster) {
  const age = mob.tickCount
  try {
    mob.tickCount = ALC_CREDIT
    mob.setLastHurtByPlayer(caster)
  } finally {
    mob.tickCount = age
  }
}

// Links the bolt that this cast just spawned to its caster. Every cast claims its own bolt at once, also casts by mobs and
// machines, so the only unclaimed new bolt at the hit position is the one from this cast.
function alcCast(e) {
  if (!(e.resolveEffect instanceof ALC_Effect)) return null
  const hit = e.rayTraceResult
  const at = hit instanceof ALC_EntityHit ? hit.getEntity() : hit.getLocation()
  const x = Number(at.x), y = Number(at.y), z = Number(at.z)
  const near = e.world.getEntitiesOfClass(ALC_Bolt, new ALC_AABB(x - 1, y - 1, z - 1, x + 1, y + 1, z + 1))
  let mine = null
  near.forEach(b => { if (b.tickCount == 0 && alcFind(b) == null) mine = b })
  if (mine == null) return null
  alcBolts = alcBolts.filter(c => alcTick - c.tick <= ALC_KEEP)
  alcBolts.push({ bolt: String(mine.uuid), player: e.shooter instanceof ALC_Player ? e.shooter.uuid : null, tick: alcTick })
  return mine
}

function alcFind(bolt) {
  const id = String(bolt.uuid)
  let found = null
  alcBolts.forEach(c => { if (c.bolt == id) found = c })
  return found
}

function alcStrike(e) {
  const bolt = e.getLightning()
  const mob = e.getEntity()
  if (!(bolt instanceof ALC_Bolt) || !(mob instanceof ALC_Living) || mob instanceof ALC_Player) return false
  const cast = alcFind(bolt)
  if (cast == null || cast.player == null || alcOwned(mob)) return false
  const caster = mob.server.getPlayerList().getPlayer(cast.player)
  if (caster == null) return false
  alcCredit(mob, caster)
  return true
}

NativeEvents.onEvent('com.hollingsworth.arsnouveau.api.event.EffectResolveEvent$Post', e => {
  try { alcCast(e) } catch (x) { alcWarn('cast', x) }
})

NativeEvents.onEvent('lowest', 'net.neoforged.neoforge.event.entity.EntityStruckByLightningEvent', e => {
  try {
    if (alcStrike(e) && ++alcLogged <= 5) console.info('[ars_lightning_credit] credited a real strike on ' + e.getEntity())
  } catch (x) { alcWarn('strike', x) }
})

ServerEvents.tick(event => { alcTick++ })

console.info('[ars_lightning_credit] loaded')
