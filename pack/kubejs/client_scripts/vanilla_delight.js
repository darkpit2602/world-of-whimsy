// Vanilla Delights: client side (Juliet, 2026-12-02: "food only"). Details: workspace/display-vanilla-delight-compat.md.
//
// Hidden in JEI: its kitchen furniture (the Whimsy Kitchen is the pack's kitchen) and its butter (Farm & Charm's is
// the pack's butter). server_scripts/vanilla_delight.js takes their recipes away. That's 40 items:
// - Modular Cabinet, Patterned Cabinet and Modular Stove;
// - 36 legacy stone stoves, stone cabinets and wood cutting boards (no recipes; the mod is removing them);
// - Butter.
// The Modular Cutting Board and its 5 patterns stay.
const VANILLA_DELIGHT_HIDDEN = [
  'vanilladelight:acacia_cutting_board',
  'vanilladelight:bamboo_cutting_board',
  'vanilladelight:birch_cutting_board',
  'vanilladelight:butter',
  'vanilladelight:cherry_cutting_board',
  'vanilladelight:crimson_cutting_board',
  'vanilladelight:dark_oak_cutting_board',
  'vanilladelight:deepslate_bricks_cabinet',
  'vanilladelight:deepslate_bricks_stove',
  'vanilladelight:end_stone_bricks_cabinet',
  'vanilladelight:end_stone_bricks_stove',
  'vanilladelight:jungle_cutting_board',
  'vanilladelight:mangrove_cutting_board',
  'vanilladelight:modular_cabinet',
  'vanilladelight:modular_stove',
  'vanilladelight:mud_bricks_stove',
  'vanilladelight:nether_bricks_cabinet',
  'vanilladelight:nether_bricks_stove',
  'vanilladelight:oak_cutting_board',
  'vanilladelight:patterned_cabinet',
  'vanilladelight:polished_andesite_cabinet',
  'vanilladelight:polished_andesite_stove',
  'vanilladelight:polished_basalt_cabinet',
  'vanilladelight:polished_basalt_stove',
  'vanilladelight:polished_deepslate_cabinet',
  'vanilladelight:polished_deepslate_stove',
  'vanilladelight:polished_diorite_cabinet',
  'vanilladelight:polished_diorite_stove',
  'vanilladelight:polished_granite_cabinet',
  'vanilladelight:polished_granite_stove',
  'vanilladelight:purpur_block_cabinet',
  'vanilladelight:purpur_stove',
  'vanilladelight:red_sandstone_cabinet',
  'vanilladelight:red_sandstone_stove',
  'vanilladelight:sandstone_cabinet',
  'vanilladelight:sandstone_stove',
  'vanilladelight:spruce_cutting_board',
  'vanilladelight:stone_bricks_stove',
  'vanilladelight:stone_cabinet',
  'vanilladelight:warped_cutting_board'
]

RecipeViewerEvents.removeEntries('item', event => {
  VANILLA_DELIGHT_HIDDEN.forEach(id => { try { event.remove(id) } catch (err) { console.warn('vanilla delight: ' + err) } })
})
