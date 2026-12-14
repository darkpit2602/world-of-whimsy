// Handcrafted: the pieces the pack can do without (Juliet's checklist, 2026-12-02; first round 2026-12-01: "dont remove
// yet. just hide all of the items we have duplicates for"). Handcrafted stays installed, so placed blocks keep working.
//
// Hidden (181): chair, table, side table, nightstand, desk, drawer, cupboard, counter, shelf, couch and fancy bed in all
// 11 woods (the Whimsy furniture line covers them), the benches and dining benches (11 woods + plain + frozen), the 16
// cushions and 16 bed sheets, the oven, kitchen hood + pipe (the Whimsy Kitchen's stove and range hood) and the
// stackable book. Kept: trophies, crockery, pots, trims, the berry jam jar, the fancy painting and the hammer.
// Quests DEC-004 to DEC-006 now ask for Whimsy pieces instead (chapters/building_decor.snbt).
// This file hides them in JEI; server_scripts/handcrafted.js takes their recipes away.
const HANDCRAFTED_WOODS = ['acacia', 'bamboo', 'birch', 'cherry', 'crimson', 'dark_oak', 'jungle', 'mangrove', 'oak',
  'spruce', 'warped']
const HANDCRAFTED_WOOD_SHAPES = ['chair', 'table', 'side_table', 'nightstand', 'desk', 'drawer', 'cupboard', 'counter',
  'shelf', 'couch', 'fancy_bed', 'bench', 'dining_bench']
const HANDCRAFTED_COLOURS = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray', 'light_gray',
  'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black']
const HANDCRAFTED_HIDDEN_LIST = ['handcrafted:oven', 'handcrafted:kitchen_hood', 'handcrafted:kitchen_hood_pipe',
  'handcrafted:stackable_book', 'handcrafted:bench', 'handcrafted:frozen_bench']
HANDCRAFTED_WOODS.forEach(wood => HANDCRAFTED_WOOD_SHAPES.forEach(shape =>
  HANDCRAFTED_HIDDEN_LIST.push('handcrafted:' + wood + '_' + shape)))
HANDCRAFTED_COLOURS.forEach(colour => {
  HANDCRAFTED_HIDDEN_LIST.push('handcrafted:' + colour + '_sheet')
  HANDCRAFTED_HIDDEN_LIST.push('handcrafted:' + colour + '_cushion')
})

RecipeViewerEvents.removeEntries('item', event => {
  HANDCRAFTED_HIDDEN_LIST.forEach(id => { try { event.remove(id) } catch (err) { console.warn('handcrafted: ' + err) } })
})
