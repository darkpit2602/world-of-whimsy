// Tamed Sculkraptors act like pets (by levi for rain, 2026-12-22).
// Archie's Dino Mod gives them the Warden brain. Each sound, smell or bump adds anger, and for a TAMED raptor
// one hit of anger is already "full rage". The mod's target check does not skip pets, villagers or players.
// This script:
// - keeps the hearing, sniffing and touch cooldowns running on tamed raptors, so they do not get angry by themselves
// - calls them off, and blocks their damage, if the target is a player, an owned pet, a villager or a named friendly mob
// - lets them fight what hurt them, what hurt their owner, what their owner hit, and hostile mobs
// Wild raptors are not changed. To undo: delete this file and run "kubejs reload server-scripts".

const TSR_TYPE = 'ec_ad:sculkraptor'
const TSR_SCAN = 40      // ticks between searches for loaded raptors
const TSR_CHECK = 5      // ticks between target checks
const TSR_CALM = 100     // cooldown length in ticks, longer than TSR_SCAN
const TSR_Mem = Java.loadClass('net.minecraft.world.entity.ai.memory.MemoryModuleType')
const TSR_Unit = Java.loadClass('net.minecraft.util.Unit')
const TSR_Raptor = Java.loadClass('com.eternal_creations.archies_dino_mod.common.entity.mob.sculkraptor.SculkraptorEntity')
const TSR_Player = Java.loadClass('net.minecraft.world.entity.player.Player')
const TSR_Ownable = Java.loadClass('net.minecraft.world.entity.OwnableEntity')
const TSR_Villager = Java.loadClass('net.minecraft.world.entity.npc.AbstractVillager')
const TSR_Enemy = Java.loadClass('net.minecraft.world.entity.monster.Enemy')
const TSR_EntityType = Java.loadClass('net.minecraft.world.entity.EntityType')

let tsrPets = []
let tsrTick = 0
let tsrErrors = 0
let tsrFirstScan = true
let tsrCalledOff = 0

function tsrError(where, x) {
  tsrErrors++
  if (tsrErrors <= 5) console.warn('[tamed_sculkraptor] ' + where + ': ' + x)
}

function tsrTamed(e) {
  return e instanceof TSR_Raptor && e.getOwnerUUID() != null
}

function tsrMayFight(raptor, t) {
  if (t instanceof TSR_Player) return false
  if (t instanceof TSR_Ownable && t.getOwnerUUID() != null) return false
  if (t instanceof TSR_Villager) return false
  if (t instanceof TSR_Enemy) return true
  if (t.hasCustomName()) return false
  if (raptor.getLastHurtByMob() == t) return true
  const owner = raptor.getOwner()
  return owner != null && (owner.getLastHurtMob() == t || owner.getLastHurtByMob() == t)
}

function tsrCallOff(raptor, t) {
  raptor.clearAnger(t)
  raptor.getBrain().eraseMemory(TSR_Mem.ATTACK_TARGET)
  tsrCalledOff++
  if (tsrCalledOff <= 10) console.info('[tamed_sculkraptor] called off a raptor from ' + t.getType())
}

// Runs once per load. Only reads, except clearAnger(itself), which does nothing.
function tsrSelfTest(r) {
  const fails = []
  const t = (name, fn) => { try { fn() } catch (x) { fails.push(name + ': ' + x) } }
  t('getTarget', () => r.getTarget())
  t('isRemoved', () => r.isRemoved())
  t('hasCustomName', () => r.hasCustomName())
  t('getLastHurtByMob', () => r.getLastHurtByMob())
  t('getLastHurtMob', () => r.getLastHurtMob())
  t('getOwner', () => r.getOwner())
  t('getType', () => String(r.getType()))
  t('clearAnger', () => r.clearAnger(r))
  t('equality', () => { if (!(r.getBrain() == r.getBrain())) throw 'not equal' })
  t('getActual', () => r.damageSources().mobAttack(r).getActual())
  t('cooldown', () => { if (!r.getBrain().hasMemoryValue(TSR_Mem.VIBRATION_COOLDOWN)) throw 'not set' })
  t('pet rule', () => { if (tsrMayFight(r, r)) throw 'owned pet allowed' })
  t('pet rule 2', () => { if (!tsrMustBlock(r, r) || !tsrMustBlock(r, r)) throw 'pet damage not blocked' })
  t('owner rule', () => { if (r.getOwner() != null && !tsrMustBlock(r, r.getOwner())) throw 'owner damage not blocked' })
  console.info('[tamed_sculkraptor] self-test: ' + (fails.length ? 'FAILED ' + fails.join(' | ') : 'ok'))
}

function tsrScan(server) {
  const found = []
  const type = TSR_EntityType.byString(TSR_TYPE).get()
  server.getAllLevels().forEach(level => {
    level.getEntities(type, e => e.getOwnerUUID() != null).forEach(e => { found.push(e) })
  })
  found.forEach(r => {
    const brain = r.getBrain()
    brain.setMemoryWithExpiry(TSR_Mem.VIBRATION_COOLDOWN, TSR_Unit.INSTANCE, TSR_CALM)
    brain.setMemoryWithExpiry(TSR_Mem.SNIFF_COOLDOWN, TSR_Unit.INSTANCE, TSR_CALM)
    brain.setMemoryWithExpiry(TSR_Mem.TOUCH_COOLDOWN, TSR_Unit.INSTANCE, TSR_CALM)
  })
  tsrPets = found
  if (tsrFirstScan) {
    tsrFirstScan = false
    console.info('[tamed_sculkraptor] first scan: ' + found.length + ' tamed raptors loaded')
    if (found.length > 0) tsrSelfTest(found[0])
  }
}

ServerEvents.tick(event => {
  tsrTick++
  if (tsrErrors > 50) return
  try {
    if (tsrTick % TSR_SCAN == 1) tsrScan(event.server)
    if (tsrTick % TSR_CHECK != 0) return
    tsrPets.forEach(r => {
      if (r.isRemoved()) return
      const t = r.getTarget()
      if (t != null && !tsrMayFight(r, t)) tsrCallOff(r, t)
    })
  } catch (x) { tsrError('tick', x) }
})

// Safety net: bites, spit and sonic boom from a tamed raptor cannot hurt a friendly target.
// No const/let inside try blocks: Rhino fails on them from the second call.
function tsrMustBlock(attacker, victim) {
  return attacker != null && tsrTamed(attacker) && !tsrMayFight(attacker, victim)
}
function tsrDamage(e) {
  const attacker = e.getSource().getActual() // KubeJS name for DamageSource.getEntity
  if (!tsrMustBlock(attacker, e.getEntity())) return
  e.setCanceled(true)
  tsrCallOff(attacker, e.getEntity())
}
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent', e => {
  try { tsrDamage(e) } catch (x) { tsrError('damage', x) }
})

console.info('[tamed_sculkraptor] loaded')
