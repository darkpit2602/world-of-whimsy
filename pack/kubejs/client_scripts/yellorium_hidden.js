// Yellorium is retired: uranium replaces it (Darkpit, 2026-12-30). Hides the leftovers in JEI. Client side only.
// Recipes, ore drops and the museum piece are in kubejs/data. Liquid yellorium stays: reactors and verderium use it.
var YELLORIUM_HIDDEN = ['bigreactors:yellorium_ingot', 'bigreactors:yellorium_block', 'bigreactors:raw_yellorium', 'bigreactors:raw_yellorium_block', 'mysticalagriculture:yellorium_seeds', 'mysticalagriculture:yellorium_essence']
RecipeViewerEvents.removeEntries('item', event => {
  YELLORIUM_HIDDEN.forEach(id => { try { event.remove(id) } catch (err) { console.warn('yellorium hidden: ' + err) } })
})
