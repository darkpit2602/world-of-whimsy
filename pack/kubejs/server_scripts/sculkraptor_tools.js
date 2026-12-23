// Raptor Talon and Animal Crate fixes for tamed Sculkraptors (by levi for rain, 2026-12-22).
// TALON: Archie's Dino Mod compares owner ids as Java objects, not by value, so the talon ignores raptors after
//   the owner relogs or the raptor reloads. Just before the talon runs, this script puts the player's own id object
//   back on their loaded raptors in that dimension. It runs only for a talon click on a block, not while the talon
//   is on its 30 s cooldown (a relog clears that cooldown), and it skips raptors whose link is still good.
// CRATE: Whimsy Nature's Animal Crate refuses mobs in the MONSTER category, and Sculkraptors are in it. This script
//   lets an owner crate their own raptor. Wild raptors and other people's raptors still go to the normal crate rules.
//   The full crate is built and checked first, and the raptor is removed last, so an error cannot lose the pet.
// No const/let inside try blocks: Rhino fails on them from the second call.
// To undo: delete this file and run "kubejs reload server-scripts". Crated raptors can still be let out.

const SRT_Raptor = Java.loadClass('com.eternal_creations.archies_dino_mod.common.entity.mob.sculkraptor.SculkraptorEntity')
const SRT_Talon = Java.loadClass('com.eternal_creations.archies_dino_mod.common.items.RaptorTalonItem')
const SRT_Crate = Java.loadClass('com.whimsy.whimsynature.crate.AnimalCrateItem')
const SRT_CrateEvent = Java.loadClass('com.whimsy.whimsynature.crate.CrateAnimalEvent')
const SRT_NeoForge = Java.loadClass('net.neoforged.neoforge.common.NeoForge')
const SRT_EntityType = Java.loadClass('net.minecraft.world.entity.EntityType')
const SRT_Player = Java.loadClass('net.minecraft.world.entity.player.Player')
const SRT_ItemStack = Java.loadClass('net.minecraft.world.item.ItemStack')
const SRT_Tag = Java.loadClass('net.minecraft.nbt.CompoundTag')
const SRT_Components = Java.loadClass('net.minecraft.core.component.DataComponents')
const SRT_CustomData = Java.loadClass('net.minecraft.world.item.component.CustomData')
const SRT_Interact = Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$EntityInteract')
const SRT_Hand = Java.loadClass('net.minecraft.world.InteractionHand')
const SRT_Result = Java.loadClass('net.minecraft.world.InteractionResult')
const SRT_UUID = Java.loadClass('java.util.UUID')

let srtWarnings = 0
let srtTested = false
let srtTick = 0

function srtWarn(where, x) {
  if (++srtWarnings <= 10) console.warn('[sculkraptor_tools] ' + where + ': ' + x)
}

function srtId(player) { return player.uuid } // KubeJS name for getUUID()

function srtOwns(player, raptor) {
  const owner = raptor.getOwnerUUID()
  return owner != null && String(owner) == String(srtId(player))
}

function srtRaptors(level) {
  const found = []
  level.getEntities(SRT_EntityType.byString('ec_ad:sculkraptor').get(), e => e.getOwnerUUID() != null)
    .forEach(e => { found.push(e) })
  return found
}

// ---- Talon ----
function srtRelink(player, raptor) {
  const id = srtId(player)
  const old = raptor.getOwnerUUID()
  if (id == null || old === id) return false
  // The game ignores a write of an equal value, so clear it first.
  try {
    raptor.setOwnerUUID(null)
    raptor.setOwnerUUID(id)
  } catch (x) {
    raptor.setOwnerUUID(old)
    throw x
  }
  return true
}

function srtTalon(e) {
  const item = e.getItemStack().getItem()
  if (!(item instanceof SRT_Talon)) return
  const player = e.getEntity()
  if (player.getCooldowns().isOnCooldown(item)) return
  let own = 0
  let fixed = 0
  srtRaptors(e.getLevel()).forEach(r => {
    if (!srtOwns(player, r)) return
    own++
    if (srtRelink(player, r)) fixed++
  })
  console.info('[sculkraptor_tools] talon used: ' + own + ' own raptors loaded, ' + fixed + ' re-linked')
}

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$RightClickBlock', e => {
  try { srtTalon(e) } catch (x) { srtWarn('talon', x) }
})

// ---- Crate ----
function srtFullCrate(crateItem, raptor) {
  const animal = new SRT_Tag()
  if (!raptor.save(animal)) return null
  const data = new SRT_Tag()
  data.put('Animal', animal)
  const full = new SRT_ItemStack(crateItem)
  full.set(SRT_Components.CUSTOM_DATA, SRT_CustomData.of(data))
  const check = SRT_Crate.animal(full)
  if (check == null || !check.hasUUID('UUID') || !check.hasUUID('Owner')) return null
  if (String(check.getUUID('UUID')) != String(raptor.uuid)) return null
  return full
}

function srtRefusal(player, raptor) {
  if (raptor.isPassenger() || raptor.isVehicle()) return Text.translatable('whimsynature.crate.riding')
  if (raptor.getTarget() instanceof SRT_Player) return Text.translatable('whimsynature.crate.angry')
  if (player.getLastHurtByMob() != null) return Text.translatable('whimsynature.crate.fighting')
  // Other Whimsy mods can say no here, the same as for a normal animal.
  const ev = new SRT_CrateEvent(srtId(player), player, raptor)
  SRT_NeoForge.EVENT_BUS.post(ev)
  return ev.getDenied()
}

function srtCrate(e) {
  const stack = e.getItemStack()
  const item = stack.getItem()
  if (!(item instanceof SRT_Crate)) return
  const raptor = e.getTarget()
  if (!(raptor instanceof SRT_Raptor) || !raptor.isAlive()) return
  const player = e.getEntity()
  if (!srtOwns(player, raptor) || SRT_Crate.isFull(stack) || raptor.getTags().contains('whimsy_no_crate')) return
  // From here this script answers the click, so the normal crate rules do not run.
  e.setCanceled(true)
  e.setCancellationResult(SRT_Result.FAIL)
  if (player.getCooldowns().isOnCooldown(item)) return
  const no = srtRefusal(player, raptor)
  if (no != null) { player.displayClientMessage(no.copy().gold(), true); return }
  if (raptor.isLeashed()) raptor.dropLeash(true, true)
  const full = srtFullCrate(item, raptor)
  if (full == null) { srtWarn('crate', 'could not pack the raptor, nothing changed'); return }
  if (stack.getCount() == 1) {
    player.setItemInHand(e.getHand(), full)
  } else {
    stack.shrink(1)
    if (!player.getInventory().add(full)) player.drop(full, false)
  }
  raptor.discard()
  player.getCooldowns().addCooldown(item, 40)
  e.setCancellationResult(SRT_Result.CONSUME)
  console.info('[sculkraptor_tools] crated raptor ' + raptor.uuid + ' for owner ' + srtId(player))
}

NativeEvents.onEvent('high', 'net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$EntityInteract', e => {
  try { srtCrate(e) } catch (x) { srtWarn('crate', x) }
})

// ---- Self-test, once per load, when a tamed raptor and its owner are both in the world ----
function srtSelfTest(player, r) {
  const fails = []
  const t = (name, fn) => { try { fn() } catch (x) { fails.push(name + ': ' + x) } }
  const crate = Item.of('whimsynature:animal_crate').getItem()
  const talon = Item.of('ec_ad:raptor_talon').getItem()
  const before = String(r.getOwnerUUID())
  t('items', () => { if (!(crate instanceof SRT_Crate) || !(talon instanceof SRT_Talon)) throw 'wrong item class' })
  t('owns', () => { if (!srtOwns(player, r)) throw 'owner not matched' })
  t('cooldown', () => player.getCooldowns().isOnCooldown(talon))
  t('relink', () => {
    srtRelink(player, r)
    if (!(r.getOwnerUUID() === srtId(player))) throw 'still not the same object'
    if (srtRelink(player, r)) throw 'good link not skipped'
    if (String(r.getOwnerUUID()) != before || !r.isTamed()) throw 'owner changed'
  })
  t('identity check', () => { if (SRT_UUID.fromString(before) === srtId(player)) throw 'equal ids count as the same object' })
  t('refusal', () => srtRefusal(player, r))
  t('message', () => Text.translatable('whimsynature.crate.riding').copy().gold())
  t('tags', () => r.getTags().contains('whimsy_no_crate'))
  t('leash', () => r.isLeashed())
  t('result', () => { if (SRT_Result.CONSUME == null || SRT_Result.FAIL == null) throw 'missing' })
  t('click calls', () => {
    // A made-up click event that is never sent, only used to check the calls.
    const ev = new SRT_Interact(player, SRT_Hand.MAIN_HAND, r)
    ev.getItemStack().getItem()
    if (ev.getTarget() !== r || ev.getEntity() !== player || ev.getHand() == null || ev.getLevel() == null) throw 'event getters'
    ev.setCanceled(true)
    ev.setCancellationResult(SRT_Result.FAIL)
    if (!ev.isCanceled()) throw 'cancel did not work'
    const missing = []
    ;['displayClientMessage', 'setItemInHand', 'drop', 'getInventory'].forEach(n => { if (typeof player[n] != 'function') missing.push(n) })
    ;['discard', 'dropLeash', 'isAlive', 'isPassenger', 'isVehicle'].forEach(n => { if (typeof r[n] != 'function') missing.push(n) })
    if (typeof player.getInventory().add != 'function') missing.push('inventory.add')
    if (typeof player.getCooldowns().addCooldown != 'function') missing.push('addCooldown')
    const two = new SRT_ItemStack(crate, 2)
    two.shrink(1)
    if (two.getCount() != 1) missing.push('shrink')
    if (missing.length) throw 'missing ' + missing.join(', ')
  })
  t('pack a copy', () => { if (srtFullCrate(crate, r) == null) throw 'copy not valid' })
  t('pack twice', () => { if (!SRT_Crate.isFull(srtFullCrate(crate, r))) throw 'not full' })
  console.info('[sculkraptor_tools] self-test: ' + (fails.length ? 'FAILED ' + fails.join(' | ') : 'ok'))
}

function srtTryTest(server) {
  server.getAllLevels().forEach(level => {
    srtRaptors(level).forEach(r => {
      if (srtTested) return
      const owner = r.getOwner()
      if (owner == null) return
      srtTested = true
      srtSelfTest(owner, r)
    })
  })
}

ServerEvents.tick(event => {
  if (srtTested || ++srtTick % 100 != 0) return
  try { srtTryTest(event.server) } catch (x) { srtTested = true; srtWarn('self-test', x) }
})

console.info('[sculkraptor_tools] loaded')
