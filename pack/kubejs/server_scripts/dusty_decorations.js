// Dusty Decorations: market stalls, produce barrels, baskets and shop clutter (Juliet, 2026-12-30: "people want awnings
// and things like that"). Details: custom-mods/COMPATIBILITY.md, "Pack: Dusty Decorations".
//
// Hidden: pieces other mods already give us, and pieces nobody can get. The same list is in
// client_scripts/dusty_decorations.js, for JEI. Its seaglass and marine fossils are on (Juliet, 2026-12-30).
// Its plain awnings stay next to Supplementaries' patterned ones (Juliet, 2026-12-30: "keep both awnings").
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

ServerEvents.recipes(event => {
  DUSTY_HIDDEN_LIST.forEach(id => event.remove({ output: 'dustydecorations:' + id }))
  event.remove({ id: 'dustydecorations:copper_ingot_from_copper_nugget' })
  event.remove({ id: 'dustydecorations:honey_bottle_from_honey_jar' })

  // the painted paper lanterns started from its own plain one, which is hidden: Twigs' does the same job
  event.replaceInput({ mod: 'dustydecorations' }, 'dustydecorations:paper_lantern', 'twigs:paper_lantern')

  // the mod has no recipe for these: the burlap awning gets the shape of its wool ones, and seastone starts the bricks
  event.shaped('dustydecorations:burlap_awning', ['C ', 'SC'], { C: 'dustydecorations:burlap_carpet', S: 'minecraft:stick' })
    .id('kubejs:dustydecorations/burlap_awning')
  event.shaped('8x dustydecorations:seastone', ['SSS', 'SPS', 'SSS'], { S: 'minecraft:stone', P: 'minecraft:prismarine_shard' })
    .id('kubejs:dustydecorations/seastone')
  event.smelting('dustydecorations:smooth_seastone', 'dustydecorations:seastone')
    .id('kubejs:dustydecorations/smooth_seastone')
})
