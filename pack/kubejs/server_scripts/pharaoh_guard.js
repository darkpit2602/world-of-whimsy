// Pharaoh costume fix (by levi for rain, 2026-12-22).
// Let's Do Brewery gives 3% of adult zombie-type mobs a festival outfit when they spawn.
// Better Desert Temples knows its Pharaoh (a husk with 60 max health) only by its player head,
// so a Pharaoh with the festival hat never clears its temple.
// This script gives such a Pharaoh its own gear back when it enters the world or its chunk loads.
// Normal husks and other zombies keep the outfit.
// To undo: delete this file and run "kubejs reload server-scripts".

const PG_Husk = Java.loadClass('net.minecraft.world.entity.monster.Husk')
const PG_EntityType = Java.loadClass('net.minecraft.world.entity.EntityType')
const PG_Slot = Java.loadClass('net.minecraft.world.entity.EquipmentSlot')
const PG_Attributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
const PG_Util = Java.loadClass('com.yungnickyoung.minecraft.betterdeserttemples.util.PharaohUtil')

const PG_HEAD = 'minecraft:player_head[minecraft:enchantment_glint_override=true,minecraft:profile={name:"",id:[I;2077364630,2146582607,-1367858599,-232605091],properties:[{name:"textures",value:"eyJ0ZXh0dXJlcyI6eyJTS0lOIjp7InVybCI6Imh0dHA6Ly90ZXh0dXJlcy5taW5lY3JhZnQubmV0L3RleHR1cmUvMTM1MGMwNDk5YTY4YmNkOWM3NWIyNWMxOTIzMTQzOWIxMDhkMDI3NTlmNDM1ZTMzZTRhZWU5ZWQxZGQyNDFhMiJ9fX0="}]}]'
const PG_CHEST = 'minecraft:golden_chestplate[minecraft:enchantment_glint_override=true]'
const PG_SWORD = 'minecraft:golden_sword[minecraft:unbreakable={},minecraft:enchantments={levels:{"minecraft:sharpness":1,"minecraft:sweeping_edge":3,"minecraft:vanishing_curse":1}}]'

let pgTested = false

function pgId(husk, slot) {
  return String(husk.getItemBySlot(slot).getId())
}

function pgIsHatted(husk) {
  return pgId(husk, PG_Slot.HEAD) == 'brewery:brewfest_hat_red'
    && husk.getAttributeBaseValue(PG_Attributes.MAX_HEALTH) == 60
    && pgId(husk, PG_Slot.OFFHAND) == 'minecraft:shield'
}

function pgRepair(husk) {
  if (!pgIsHatted(husk)) return false
  husk.setItemSlot(PG_Slot.HEAD, Item.of(PG_HEAD))
  if (pgId(husk, PG_Slot.CHEST) == 'brewery:brewfest_regalia') husk.setItemSlot(PG_Slot.CHEST, Item.of(PG_CHEST))
  if (pgId(husk, PG_Slot.MAINHAND).startsWith('brewery:')) husk.setItemSlot(PG_Slot.MAINHAND, Item.of(PG_SWORD))
  if (husk.getOriginalSpawnPos() == null) husk.setOriginalSpawnPos(husk.position())
  return true
}

EntityEvents.spawned('minecraft:husk', event => {
  try {
    if (pgRepair(event.entity)) console.info('[pharaoh_guard] restored a Pharaoh at ' + event.entity.blockPosition() + ', recognized: ' + PG_Util['isPharaoh(java.lang.Object)'](event.entity))
  } catch (x) { console.warn('[pharaoh_guard] ' + x) }
})

// Runs once per load. The test husks are never added to the world and never discarded.
function pgSelfTest(level) {
  const fails = []
  const boss = new PG_Husk(PG_EntityType.HUSK, level)
  boss.getAttribute(PG_Attributes.MAX_HEALTH).setBaseValue(60)
  boss.setItemSlot(PG_Slot.HEAD, Item.of('brewery:brewfest_hat_red'))
  boss.setItemSlot(PG_Slot.CHEST, Item.of('brewery:brewfest_regalia'))
  boss.setItemSlot(PG_Slot.OFFHAND, Item.of('minecraft:shield'))
  if (PG_Util['isPharaoh(java.lang.Object)'](boss)) fails.push('hatted boss already recognized')
  if (!pgRepair(boss)) fails.push('boss not repaired')
  if (!PG_Util['isPharaoh(java.lang.Object)'](boss)) fails.push('boss not recognized after repair')
  if (pgId(boss, PG_Slot.CHEST) != 'minecraft:golden_chestplate') fails.push('chest wrong')
  const plain = new PG_Husk(PG_EntityType.HUSK, level)
  plain.setItemSlot(PG_Slot.HEAD, Item.of('brewery:brewfest_hat_red'))
  if (pgRepair(plain)) fails.push('normal husk changed')
  console.info('[pharaoh_guard] self-test: ' + (fails.length ? 'FAILED ' + fails.join(' | ') : 'ok'))
}

ServerEvents.tick(event => {
  if (pgTested) return
  pgTested = true
  try { pgSelfTest(event.server.overworld()) } catch (x) { console.warn('[pharaoh_guard] self-test: ' + x) }
})

console.info('[pharaoh_guard] loaded')
