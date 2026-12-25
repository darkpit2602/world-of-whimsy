// Tamed dinos never hurt or target pets of the same owner (by levi for rain, 2026-12-25).
// Archie's Dino Mod (ec_ad 1.0.8) compares owner UUIDs with ==, so its own check fails after dinos reload from disk.
// This script cancels damage and targeting from a tamed dino to any pet with the same owner.
// Not changed: wild dinos, hostile mobs, players, and pets of other owners.
// To undo: delete this file and run "kubejs reload server-scripts".

const DSO_Dino = Java.loadClass('com.eternal_creations.archies_dino_mod.common.entity.base.AbstractComplexMob')
const DSO_Ownable = Java.loadClass('net.minecraft.world.entity.OwnableEntity')
const DSO_EntityType = Java.loadClass('net.minecraft.world.entity.EntityType')
const DSO_UUID = Java.loadClass('java.util.UUID')

let dsoErrors = 0
let dsoBlocked = 0
let dsoTested = false

function dsoError(where, x) {
  dsoErrors++
  if (dsoErrors <= 5) console.warn('[dino_same_owner] ' + where + ': ' + x)
}

function dsoSameOwner(attacker, victim) {
  if (!(attacker instanceof DSO_Dino) || !(victim instanceof DSO_Ownable) || attacker == victim) return false
  const a = attacker.getOwnerUUID()
  const b = victim.getOwnerUUID()
  return a != null && b != null && String(a) == String(b)
}

function dsoDamage(e) {
  if (!dsoSameOwner(e.getSource().getActual(), e.getEntity())) return // getActual = DamageSource.getEntity
  e.setCanceled(true)
  dsoBlocked++
  if (dsoBlocked <= 20) console.info('[dino_same_owner] blocked damage to ' + e.getEntity().getType())
}

function dsoTarget(e) {
  if (dsoSameOwner(e.getEntity(), e.getNewAboutToBeSetTarget())) e.setCanceled(true)
}

// No const/let inside try blocks: Rhino fails on them from the second call.
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent', e => {
  try { dsoDamage(e) } catch (x) { dsoError('damage', x) }
})
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingChangeTargetEvent', e => {
  try { dsoTarget(e) } catch (x) { dsoError('target', x) }
})

// Runs once per load. The test dinos are never added to the world.
function dsoMake(level, type, owner) {
  const d = DSO_EntityType.byString(type).get().create(level)
  d.setSilent(true)
  d.setTamed(true)
  d.setOwnerUUID(DSO_UUID.fromString(owner)) // a new UUID object each time, like after a reload
  return d
}
function dsoSelfTest(level) {
  const fails = []
  const one = '00000000-0000-4000-8000-000000000001'
  const a = dsoMake(level, 'ec_ad:therimoss', one)
  const b = dsoMake(level, 'ec_ad:lushsaur', one)
  const c = dsoMake(level, 'ec_ad:lushsaur', '00000000-0000-4000-8000-000000000002')
  const before = dsoBlocked
  const health = b.getHealth()
  b.attack(a.damageSources().mobAttack(a), 5) // KubeJS name for hurt
  if (dsoBlocked != before + 1 || b.getHealth() != health) fails.push('damage not blocked')
  a.setTarget(b)
  if (a.getTarget() != null) fails.push('target not blocked')
  a.setTarget(c)
  if (a.getTarget() == null) fails.push('other owner target blocked')
  if (dsoSameOwner(a, c)) fails.push('other owner protected')
  console.info('[dino_same_owner] self-test: ' + (fails.length ? 'FAILED ' + fails.join(' | ') : 'ok'))
}

ServerEvents.tick(event => {
  if (dsoTested || event.server.getPlayerList().getPlayers().isEmpty()) return
  dsoTested = true
  try { dsoSelfTest(event.server.getPlayerList().getPlayers().get(0).level) } catch (x) { dsoError('self-test', x) }
})

console.info('[dino_same_owner] loaded')
