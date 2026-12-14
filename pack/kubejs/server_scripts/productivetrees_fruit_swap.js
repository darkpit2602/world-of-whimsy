// Productive Trees fruit -> Croptopia fruit (World of Whimsy, 2026-11-29, Juliet: keep Productive Trees' trees, wood
// and breeding, but use Croptopia's fruit). Only fruit Croptopia also has is swapped; Productive Trees' other fruit
// and nuts (papaya, hazelnut, the cherry and apple kinds...) stay its own.
// - Picked, fallen or broken-off fruit: Productive Trees hands it out from code (right-click harvest, falling fruit),
//   not only from loot tables, so the swap happens when the fruit appears as a dropped item.
// - Anything that still gets one (old stacks, a machine putting it straight into an inventory): a crafting recipe
//   turns it into the Croptopia fruit, and every recipe that asked for it by id takes the shared c:crops tag instead.
// - The Productive Trees fruit is hidden in JEI (client_scripts/productivetrees_fruit_swap_client.js).
// Delete both scripts to undo.

// Productive Trees id -> Croptopia id (both mods put each pair in c:crops/<croptopia name>)
var PT_FRUIT_SWAP = {"productivetrees:apricot": "croptopia:apricot", "productivetrees:avocado": "croptopia:avocado", "productivetrees:banana": "croptopia:banana", "productivetrees:coconut": "croptopia:coconut", "productivetrees:date": "croptopia:date", "productivetrees:fig": "croptopia:fig", "productivetrees:grapefruit": "croptopia:grapefruit", "productivetrees:kumquat": "croptopia:kumquat", "productivetrees:lemon": "croptopia:lemon", "productivetrees:lime": "croptopia:lime", "productivetrees:mango": "croptopia:mango", "productivetrees:nectarine": "croptopia:nectarine", "productivetrees:orange": "croptopia:orange", "productivetrees:peach": "croptopia:peach", "productivetrees:pear": "croptopia:pear", "productivetrees:persimmon": "croptopia:persimmon", "productivetrees:plum": "croptopia:plum", "productivetrees:star_fruit": "croptopia:starfruit", "productivetrees:almond": "croptopia:almond", "productivetrees:cashew": "croptopia:cashew", "productivetrees:pecan": "croptopia:pecan", "productivetrees:walnut": "croptopia:walnut"}

EntityEvents.spawned(event => {
  var entity = event.entity
  if (entity.type != 'minecraft:item') return
  var stack = entity.item
  var swap = PT_FRUIT_SWAP[stack.id]
  if (!swap) return
  entity.item = Item.of(swap, stack.count)
})

ServerEvents.recipes(event => {
  Object.keys(PT_FRUIT_SWAP).forEach(pt => {
    var croptopia = PT_FRUIT_SWAP[pt]
    var name = croptopia.split(':')[1]
    event.replaceInput({ input: pt }, pt, '#c:crops/' + name)
    event.shapeless(croptopia, [pt]).id('kubejs:productivetrees_fruit_swap/' + name)
  })
})
