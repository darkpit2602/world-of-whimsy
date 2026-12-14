// Magic Vibe Decorations: pack rules (Juliet, 2026-11-26). Details: workspace/decor-picks-compat.md.
//
// Legendary crystals: the Overworld Secrets, Nether and Ender Amethyst crystals give an aura (creepers die, zombies
// and skeletons burn, endermen and phantoms vanish, 10 blocks). They are legendary Christmas present prizes now
// (whimsychristmas present_prizes/legendary.json), so their crafting recipes go. These three are the only way into
// each family: druse and columns come from shearing a placed crystal, the geode from six of its shards.
//
// Plushies are never crafted in World of Whimsy (drops and rewards only), so the cat and spider plushie recipes go.
//
// Small Book Pile (4 books) was the same recipe as Handcrafted's Stackable Book: now 3 books and a string.
ServerEvents.recipes(event => {
  const removed = [
    'magic_vibe_decorations:overworld_secrets_crystal',
    'magic_vibe_decorations:nether_crystal',
    'magic_vibe_decorations:ender_amethyst_crystal',
    'magic_vibe_decorations:cat_plushie',
    'magic_vibe_decorations:cat_plushie_calico',
    'magic_vibe_decorations:cat_plushie_red',
    'magic_vibe_decorations:cat_plushie_tabby',
    'magic_vibe_decorations:cat_plushie_white',
    'magic_vibe_decorations:spider_plushie',
    'magic_vibe_decorations:spider_plushie_dark',
    'magic_vibe_decorations:small_book_pile'
  ]
  removed.forEach(id => event.remove({ id: id }))

  event.shapeless('magic_vibe_decorations:small_book_pile', ['minecraft:book', 'minecraft:book', 'minecraft:book', 'minecraft:string'])
    .id('kubejs:magic_vibe_decorations/small_book_pile')
})
