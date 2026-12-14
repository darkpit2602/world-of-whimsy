// Hides the Productive Trees fruit that turns into Croptopia's (see server_scripts/productivetrees_fruit_swap.js).
var PT_FRUIT_HIDDEN = ["productivetrees:apricot", "productivetrees:avocado", "productivetrees:banana", "productivetrees:coconut", "productivetrees:date", "productivetrees:fig", "productivetrees:grapefruit", "productivetrees:kumquat", "productivetrees:lemon", "productivetrees:lime", "productivetrees:mango", "productivetrees:nectarine", "productivetrees:orange", "productivetrees:peach", "productivetrees:pear", "productivetrees:persimmon", "productivetrees:plum", "productivetrees:star_fruit", "productivetrees:almond", "productivetrees:cashew", "productivetrees:pecan", "productivetrees:walnut"]
RecipeViewerEvents.removeEntries('item', event => {
  PT_FRUIT_HIDDEN.forEach(id => { try { event.remove(id) } catch (err) { console.warn('productivetrees fruit swap: ' + err) } })
})
