// Dusty Decorations: market stalls, produce barrels, baskets and shop clutter (Juliet, 2026-12-30: "people want awnings
// and things like that"). Details: custom-mods/COMPATIBILITY.md, "Pack: Dusty Decorations".
//
// Hides the same pieces in JEI that server_scripts/dusty_decorations.js takes the recipes from.
const DUSTY_COLOURS = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray', 'light_gray', 'cyan',
  'purple', 'blue', 'brown', 'green', 'red', 'black', 'plain']
const DUSTY_HIDDEN_LIST = [
  // doubles
  'paper_lantern', 'copper_nugget', 'honey_jar', 'fairy_lights', 'camera', 'camera_quadropod', 'vintage_cash_register',
  'plushie', 'smooth_stone_bricks', 'smooth_stone_brick_slab', 'smooth_stone_brick_stairs', 'smooth_stone_brick_wall',
  // no recipe or drop
  'dusty_decorations_barrel', 'bovine_skull', 'equine_skull', 'canine_skull'
]
DUSTY_COLOURS.forEach(colour => ['cushion', 'cushion_slab', 'cushion_stairs'].forEach(shape =>
  DUSTY_HIDDEN_LIST.push(colour + '_' + shape)))

RecipeViewerEvents.removeEntries('item', event => {
  DUSTY_HIDDEN_LIST.forEach(id => {
    try { event.remove('dustydecorations:' + id) } catch (err) { console.warn('dusty decorations: ' + err) }
  })
})
