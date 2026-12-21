// BetterNether gear on the pack's tier table (gear-balance PROPOSAL.md, 2026-12-12).
//   Cincinnasite = Iron (a little tougher: 400 uses), Cincinnasite-Diamond and Nether Ruby = Diamond,
//   Flaming Ruby = Netherite. Own numbers were: Flaming Ruby sword 10 damage at 2.0 speed (20 a second, Netherite 12.8)
//   and 1.2 knockback resistance for a set (1.0 is unmovable); Nether Ruby 0.8.
// Mining speed and enchantability stay the mod's own. Delete this file and restart to undo.
// Each entry: m = the item's full attribute modifier list [attribute, amount, operation, slot, id]; d = durability.
// An IIFE, because every startup script shares one scope with whimsy_balance.js.
(function () {
  var $Entry = Java.loadClass('net.minecraft.world.item.component.ItemAttributeModifiers$Entry')
  var $Mods = Java.loadClass('net.minecraft.world.item.component.ItemAttributeModifiers')
  var $Modifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
  var $Op = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
  var $SlotGroup = Java.loadClass('net.minecraft.world.entity.EquipmentSlotGroup')
  var $RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
  var $Reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  var $ArrayList = Java.loadClass('java.util.ArrayList')
  var $Components = Java.loadClass('net.minecraft.core.component.DataComponents')

  var GEAR = {
    "betternether:cincinnasite_helmet": {"m": [["minecraft:generic.armor", 2, "ADD_VALUE", "HEAD", "minecraft:armor.helmet"], ["minecraft:generic.armor_toughness", 0.5, "ADD_VALUE", "HEAD", "minecraft:armor.helmet"]]},
    "betternether:cincinnasite_chestplate": {"m": [["minecraft:generic.armor", 6, "ADD_VALUE", "CHEST", "minecraft:armor.chestplate"], ["minecraft:generic.armor_toughness", 0.5, "ADD_VALUE", "CHEST", "minecraft:armor.chestplate"]]},
    "betternether:cincinnasite_leggings": {"m": [["minecraft:generic.armor", 5, "ADD_VALUE", "LEGS", "minecraft:armor.leggings"], ["minecraft:generic.armor_toughness", 0.5, "ADD_VALUE", "LEGS", "minecraft:armor.leggings"]]},
    "betternether:cincinnasite_boots": {"m": [["minecraft:generic.armor", 2, "ADD_VALUE", "FEET", "minecraft:armor.boots"], ["minecraft:generic.armor_toughness", 0.5, "ADD_VALUE", "FEET", "minecraft:armor.boots"]]},
    "betternether:cincinnasite_sword": {"m": [["minecraft:generic.attack_damage", 5, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -2.4, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 400},
    "betternether:cincinnasite_axe": {"m": [["minecraft:generic.attack_damage", 8, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -3.1, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 400},
    "betternether:cincinnasite_pickaxe": {"m": [["minecraft:generic.attack_damage", 3, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -2.8, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 400},
    "betternether:cincinnasite_shovel": {"m": [["minecraft:generic.attack_damage", 3.5, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -3, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 400},
    "betternether:cincinnasite_hoe": {"m": [["minecraft:generic.attack_damage", 0, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -1, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 400},
    "betternether:cincinnasite_knife": {"m": [["minecraft:generic.attack_damage", 2.5, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -2, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 400},
    "betternether:cincinnasite_sword_diamond": {"m": [["minecraft:generic.attack_damage", 6, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -2.4, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 1561},
    "betternether:cincinnasite_axe_diamond": {"m": [["minecraft:generic.attack_damage", 8, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -3, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 1561},
    "betternether:cincinnasite_pickaxe_diamond": {"m": [["minecraft:generic.attack_damage", 4, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -2.8, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 1561},
    "betternether:cincinnasite_shovel_diamond": {"m": [["minecraft:generic.attack_damage", 4.5, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -3, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 1561},
    "betternether:cincinnasite_hoe_diamond": {"m": [["minecraft:generic.attack_damage", 0, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", 0, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 1561},
    "betternether:nether_ruby_helmet": {"m": [["minecraft:generic.armor", 3, "ADD_VALUE", "HEAD", "minecraft:armor.helmet"], ["minecraft:generic.armor_toughness", 2, "ADD_VALUE", "HEAD", "minecraft:armor.helmet"]]},
    "betternether:nether_ruby_chestplate": {"m": [["minecraft:generic.armor", 8, "ADD_VALUE", "CHEST", "minecraft:armor.chestplate"], ["minecraft:generic.armor_toughness", 2, "ADD_VALUE", "CHEST", "minecraft:armor.chestplate"]]},
    "betternether:nether_ruby_leggings": {"m": [["minecraft:generic.armor", 6, "ADD_VALUE", "LEGS", "minecraft:armor.leggings"], ["minecraft:generic.armor_toughness", 2, "ADD_VALUE", "LEGS", "minecraft:armor.leggings"]]},
    "betternether:nether_ruby_boots": {"m": [["minecraft:generic.armor", 3, "ADD_VALUE", "FEET", "minecraft:armor.boots"], ["minecraft:generic.armor_toughness", 2, "ADD_VALUE", "FEET", "minecraft:armor.boots"]]},
    "betternether:nether_ruby_sword": {"m": [["minecraft:generic.attack_damage", 6, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -2.4, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 1561},
    "betternether:nether_ruby_axe": {"m": [["minecraft:generic.attack_damage", 8, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -3, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 1561},
    "betternether:nether_ruby_pickaxe": {"m": [["minecraft:generic.attack_damage", 4, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -2.8, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 1561},
    "betternether:nether_ruby_shovel": {"m": [["minecraft:generic.attack_damage", 4.5, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -3, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 1561},
    "betternether:nether_ruby_hoe": {"m": [["minecraft:generic.attack_damage", 0, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", 0, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 1561},
    "betternether:nether_ruby_knife": {"m": [["minecraft:generic.attack_damage", 3.5, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -2, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 1561},
    "betternether:flaming_ruby_helmet": {"m": [["minecraft:generic.armor", 3, "ADD_VALUE", "HEAD", "minecraft:armor.helmet"], ["minecraft:generic.armor_toughness", 3, "ADD_VALUE", "HEAD", "minecraft:armor.helmet"], ["minecraft:generic.knockback_resistance", 0.1, "ADD_VALUE", "HEAD", "minecraft:armor.helmet"]]},
    "betternether:flaming_ruby_chestplate": {"m": [["minecraft:generic.armor", 8, "ADD_VALUE", "CHEST", "minecraft:armor.chestplate"], ["minecraft:generic.armor_toughness", 3, "ADD_VALUE", "CHEST", "minecraft:armor.chestplate"], ["minecraft:generic.knockback_resistance", 0.1, "ADD_VALUE", "CHEST", "minecraft:armor.chestplate"]]},
    "betternether:flaming_ruby_leggings": {"m": [["minecraft:generic.armor", 6, "ADD_VALUE", "LEGS", "minecraft:armor.leggings"], ["minecraft:generic.armor_toughness", 3, "ADD_VALUE", "LEGS", "minecraft:armor.leggings"], ["minecraft:generic.knockback_resistance", 0.1, "ADD_VALUE", "LEGS", "minecraft:armor.leggings"]]},
    "betternether:flaming_ruby_boots": {"m": [["minecraft:generic.armor", 3, "ADD_VALUE", "FEET", "minecraft:armor.boots"], ["minecraft:generic.armor_toughness", 3, "ADD_VALUE", "FEET", "minecraft:armor.boots"], ["minecraft:generic.knockback_resistance", 0.1, "ADD_VALUE", "FEET", "minecraft:armor.boots"]]},
    "betternether:flaming_ruby_sword": {"m": [["minecraft:generic.attack_damage", 7, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -2.4, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 2031},
    "betternether:flaming_ruby_axe": {"m": [["minecraft:generic.attack_damage", 9, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -3, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 2031},
    "betternether:flaming_ruby_pickaxe": {"m": [["minecraft:generic.attack_damage", 5, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -2.8, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 2031},
    "betternether:flaming_ruby_shovel": {"m": [["minecraft:generic.attack_damage", 5.5, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -3, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 2031},
    "betternether:flaming_ruby_hoe": {"m": [["minecraft:generic.attack_damage", 0, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", 0, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 2031},
    "betternether:flaming_ruby_knife": {"m": [["minecraft:generic.attack_damage", 4.5, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_damage"], ["minecraft:generic.attack_speed", -2, "ADD_VALUE", "MAINHAND", "minecraft:base_attack_speed"]], "d": 2031}
  }

  ItemEvents.modification(event => {
    var ok = 0, bad = 0
    Object.keys(GEAR).forEach(id => {
      var e = GEAR[id]
      try {
        event.modify(id, item => {
          var list = new $ArrayList()
          e.m.forEach(m => {
            var attr = $Reg.ATTRIBUTE.getHolder($RL.parse(m[0])).get()
            list.add(new $Entry(attr, new $Modifier($RL.parse(m[4]), m[1], $Op.valueOf(m[2])), $SlotGroup.valueOf(m[3])))
          })
          // as in whimsy_balance.js: the whole component with "show in tooltip" on, so the numbers show
          item.set($Components.ATTRIBUTE_MODIFIERS, new $Mods(list, true))
          if (e.d) item.setMaxDamage(e.d)
        })
        ok++
      } catch (err) {
        bad++
        console.error('better nether balance: could not change ' + id + ': ' + err)
      }
    })
    console.info('better nether balance: changed ' + ok + ' items, ' + bad + ' failed')
  })
})()
