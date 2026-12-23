// Pets are safe from player spells (by levi for rain, 2026-12-22).
// Iron's Spells only spares the caster's own pets, and some spells not even those.
// This script cancels Iron's Spells damage (addon spells too) from a player, or a player's summon, to any tamed pet.
// Not changed: spells on players, wild animals, mobs and summons, and spells cast by mobs.
// To undo: delete this file and run "kubejs reload server-scripts".

const PSS_Spell = Java.loadClass('io.redspace.ironsspellbooks.damage.SpellDamageSource')
const PSS_Summon = Java.loadClass('io.redspace.ironsspellbooks.entity.mobs.IMagicSummon')
const PSS_Registry = Java.loadClass('io.redspace.ironsspellbooks.api.registry.SpellRegistry')
const PSS_Ownable = Java.loadClass('net.minecraft.world.entity.OwnableEntity')
const PSS_Player = Java.loadClass('net.minecraft.world.entity.player.Player')
const PSS_Cat = Java.loadClass('net.minecraft.world.entity.animal.Cat')
const PSS_EntityType = Java.loadClass('net.minecraft.world.entity.EntityType')
const PSS_UUID = Java.loadClass('java.util.UUID')

let pssErrors = 0
let pssBlocked = 0
let pssTested = false

function pssError(where, x) {
  pssErrors++
  if (pssErrors <= 5) console.warn('[pet_spell_safety] ' + where + ': ' + x)
}

function pssIsPet(e) {
  return e instanceof PSS_Ownable && !(e instanceof PSS_Summon) && e.getOwnerUUID() != null
}

function pssMustBlock(source, victim) {
  if (!(source instanceof PSS_Spell) || !pssIsPet(victim)) return false
  let attacker = source.getActual() // KubeJS name for DamageSource.getEntity
  if (attacker instanceof PSS_Summon) attacker = attacker.getSummoner()
  return attacker instanceof PSS_Player
}

function pssDamage(e) {
  if (!pssMustBlock(e.getSource(), e.getEntity())) return
  e.setCanceled(true)
  pssBlocked++
  if (pssBlocked <= 20) console.info('[pet_spell_safety] blocked spell damage to a pet: ' + e.getEntity().getType())
}

// No const/let inside try blocks: Rhino fails on them from the second call.
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent', e => {
  try { pssDamage(e) } catch (x) { pssError('damage', x) }
})

// Runs once per load. The test cats are never added to the world.
function pssSelfTest(player) {
  const fails = []
  const spell = PSS_Registry.SHOCKWAVE_SPELL.get().getDamageSource(player)
  const pet = new PSS_Cat(PSS_EntityType.CAT, player.level)
  pet.setSilent(true)
  pet.setTame(true, false)
  pet.setOwnerUUID(PSS_UUID.randomUUID())
  const wild = new PSS_Cat(PSS_EntityType.CAT, player.level)
  const before = pssBlocked
  const health = pet.getHealth()
  if (!pssMustBlock(spell, pet)) fails.push('pet not protected')
  else {
    pet.attack(spell, 1) // KubeJS name for hurt
    if (pssBlocked != before + 1 || pet.getHealth() != health) fails.push('event not cancelled')
  }
  if (pssMustBlock(spell, wild)) fails.push('wild cat protected')
  if (pssMustBlock(spell, player)) fails.push('player protected')
  if (pssMustBlock(player.damageSources().playerAttack(player), pet)) fails.push('melee blocked')
  console.info('[pet_spell_safety] self-test: ' + (fails.length ? 'FAILED ' + fails.join(' | ') : 'ok'))
}

ServerEvents.tick(event => {
  if (pssTested || event.server.getPlayerList().getPlayers().isEmpty()) return
  pssTested = true
  try { pssSelfTest(event.server.getPlayerList().getPlayers().get(0)) } catch (x) { pssError('self-test', x) }
})

console.info('[pet_spell_safety] loaded')
