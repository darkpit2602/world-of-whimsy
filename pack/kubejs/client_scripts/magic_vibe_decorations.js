// Magic Vibe Decorations: client side (Juliet, 2026-11-26). Details: workspace/decor-picks-compat.md.
//
// The legendary crystals don't say what they do, so each family gets a line. Range: 10 blocks, checked twice a second.
const LEGENDARY_AURAS = {
  'Creepers can\'t come within 10 blocks': [
    'magic_vibe_decorations:overworld_secrets_crystal',
    'magic_vibe_decorations:overworld_secrets_crystal_druse',
    'magic_vibe_decorations:overworld_crystal_columns',
    'magic_vibe_decorations:crystallised_overworld_crystal'
  ],
  'Sets zombies and skeletons within 10 blocks on fire': [
    'magic_vibe_decorations:nether_crystal',
    'magic_vibe_decorations:nether_fire_druse',
    'magic_vibe_decorations:nether_columns',
    'magic_vibe_decorations:crystallised_nether_crystal'
  ],
  'Banishes endermen and phantoms within 10 blocks (they drop nothing)': [
    'magic_vibe_decorations:ender_amethyst_crystal',
    'magic_vibe_decorations:ender_amethyst_druse',
    'magic_vibe_decorations:ender_amethyst_columns',
    'magic_vibe_decorations:crystallised_ender_amethyst'
  ]
}

ItemEvents.modifyTooltips(event => {
  Object.keys(LEGENDARY_AURAS).forEach(text => {
    LEGENDARY_AURAS[text].forEach(id => event.add(id, [Text.of(text).gold()]))
  })
})

// Hidden from JEI:
// - the Pale and Poplar bookshelves need woods that aren't in 1.21.1 (no recipe, no drop);
// - the cat and spider plushies: plushies are never crafted, and Juliet chose (2026-11-26) to hide them, not give
//   them another source.
RecipeViewerEvents.removeEntries('item', event => {
  [
    'magic_vibe_decorations:aesthetic_pale_bookshelf',
    'magic_vibe_decorations:aesthetic_poplar_bookshelf',
    'magic_vibe_decorations:cat_plushie',
    'magic_vibe_decorations:cat_plushie_calico',
    'magic_vibe_decorations:cat_plushie_red',
    'magic_vibe_decorations:cat_plushie_tabby',
    'magic_vibe_decorations:cat_plushie_white',
    'magic_vibe_decorations:spider_plushie',
    'magic_vibe_decorations:spider_plushie_dark'
  ].forEach(id => { try { event.remove(id) } catch (err) { console.warn('magic vibe: ' + err) } })
})
