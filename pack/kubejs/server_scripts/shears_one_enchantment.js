// Growth Serum and Worker Exploitation can't be on the same shears (Juliet, 2026-12-24): together they gave doubled
// wool from sheep that regrow it at once. The two files in kubejs/data/apothic_enchanting/enchantment stop new pairs.
// This script handles pairs made before that: Worker Exploitation comes off as soon as a player has them in their
// inventory (at login, or when they take them out of a chest). Growth Serum stays.

const SOE_Helper = Java.loadClass('net.minecraft.world.item.enchantment.EnchantmentHelper')
const SOE_SHEARS = 'c:tools/shear'
const SOE_KEEP = 'apothic_enchanting:growth_serum'
const SOE_REMOVE = 'apothic_enchanting:worker_exploitation'

function soeFix(stack) {
  let ids = []
  SOE_Helper.getEnchantmentsForCrafting(stack).keySet().forEach(e => { ids.push(String(e.getRegisteredName())) })
  if (ids.indexOf(SOE_KEEP) < 0 || ids.indexOf(SOE_REMOVE) < 0) return false
  SOE_Helper.updateEnchantments(stack, all => { all.removeIf(e => String(e.getRegisteredName()) == SOE_REMOVE) })
  return true
}

// The event hands over a copy, so this goes through the player's own inventory
PlayerEvents.inventoryChanged(event => {
  if (!event.item.hasTag(SOE_SHEARS)) return
  let inventory = event.player.inventory
  let fixed = false
  for (let i = 0; i < inventory.getContainerSize(); i++) {
    let stack = inventory.getItem(i)
    if (stack.hasTag(SOE_SHEARS) && soeFix(stack)) fixed = true
  }
  if (!fixed) return
  console.info('[shears_one_enchantment] took Worker Exploitation off shears of ' + event.player.username)
  event.player.tell(Text.gold("Growth Serum and Worker Exploitation can't be on the same shears any more, so Worker Exploitation was taken off yours."))
})
