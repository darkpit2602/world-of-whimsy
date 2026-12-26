// Iron ingots repair shears at an anvil (Juliet, 2026-12-25). The base game gives shears no repair item, so iron did
// nothing. This works as iron does on an iron pickaxe: each ingot mends a quarter and costs 1 level, on top of what
// earlier anvil work and a new name cost, and enchantments stay. Only the base game's shears.
// A startup script, because the player's own game works out the anvil's result as well as the server.
// An IIFE, because every startup script shares one scope with whimsy_balance.js.
(function () {
  var $DC = Java.loadClass('net.minecraft.core.component.DataComponents')
  var $Component = Java.loadClass('net.minecraft.network.chat.Component')

  // Through getComponents(): NeoForge gives the stack itself a second get, set, has and remove that take a Supplier, and
  // with the whole pack loaded the script can't tell which of the two is meant and stops with an error.
  function priorWork(stack) {
    return Number(stack.getComponents().getOrDefault($DC.REPAIR_COST, 0))
  }

  NativeEvents.onEvent('net.neoforged.neoforge.event.AnvilUpdateEvent', event => {
    var shears = event.getLeft()
    var iron = event.getRight()
    if (String(shears.id) != 'minecraft:shears' || String(iron.id) != 'minecraft:iron_ingot') return
    if (!shears.isDamaged()) return

    var result = shears.copy()
    var quarter = Math.floor(shears.getMaxDamage() / 4)
    var used = 0
    while (used < iron.getCount() && result.getDamageValue() > 0) {
      result.setDamageValue(Math.max(0, result.getDamageValue() - quarter))
      used++
    }

    var prior = priorWork(shears)
    var cost = prior + priorWork(iron) + used

    // The name box, as the anvil does it: a new name costs 1 level, and so does clearing one
    var name = event.getName()
    if (name != null) {
      if (String(name).trim() == '') {
        if (shears.getComponents().has($DC.CUSTOM_NAME)) {
          result.getComponents().remove($DC.CUSTOM_NAME)
          cost++
        }
      } else if (String(name) != String(shears.getHoverName().getString())) {
        result.getComponents().set($DC.CUSTOM_NAME, $Component.literal(String(name)))
        cost++
      }
    }

    result.getComponents().set($DC.REPAIR_COST, Java.loadClass('java.lang.Integer').valueOf(Math.min(prior * 2 + 1, 2147483647)))
    event.setCost(cost)
    event.setMaterialCost(used)
    event.setOutput(result)
  })
})()
