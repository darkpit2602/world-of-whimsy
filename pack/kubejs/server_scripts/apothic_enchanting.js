// World of Whimsy: Apothic Enchanting tweaks (2026-12-09). Level caps are in config/apotheosis/enchantments.cfg.

// Mending stays loot only (Juliet 2026-11-15). The Treasure Shelf would let the table roll Mending and other
// treasure enchantments, so it can't be crafted.
ServerEvents.recipes(event => {
  event.remove({ output: 'apothic_enchanting:treasure_shelf' })
})

// Life-Mending repairs gear too, so it follows the Mending rule: no table, no librarians, still found as loot.
ServerEvents.tags('enchantment', event => {
  event.remove('minecraft:non_treasure', 'apothic_enchanting:life_mending')
  event.add('minecraft:treasure', 'apothic_enchanting:life_mending')
  event.add('minecraft:on_random_loot', 'apothic_enchanting:life_mending')
})

// Whimsy furniture bookshelves count as bookshelves in recipes (Hellshelf, Seashelf, Endshelf...). Only the 33 that
// are crafted (5 planks + 3 books + a chest, a bit more than a vanilla bookshelf); Candy Cane and Evergreen are
// elf-shop only and stay out. This doesn't make them give enchanting power.
var WHIMSY_BOOKSHELVES = ['whimsyitems:furniture_acacia_bookshelf', 'whimsyitems:furniture_allspice_bookshelf', 'whimsyitems:furniture_aspen_bookshelf', 'whimsyitems:furniture_avocado_bookshelf', 'whimsyitems:furniture_balsam_fir_bookshelf', 'whimsyitems:furniture_birch_bookshelf', 'whimsyitems:furniture_cashew_bookshelf', 'whimsyitems:furniture_cedar_bookshelf', 'whimsyitems:furniture_cherry_bookshelf', 'whimsyitems:furniture_crabapple_bookshelf', 'whimsyitems:furniture_crimson_bookshelf', 'whimsyitems:furniture_dark_oak_bookshelf', 'whimsyitems:furniture_douglas_fir_bookshelf', 'whimsyitems:furniture_elderberry_bookshelf', 'whimsyitems:furniture_elm_bookshelf', 'whimsyitems:furniture_flowering_willow_bookshelf', 'whimsyitems:furniture_fustic_bookshelf', 'whimsyitems:furniture_golden_delicious_apple_bookshelf', 'whimsyitems:furniture_ironwood_bookshelf', 'whimsyitems:furniture_jacaranda_bookshelf', 'whimsyitems:furniture_jackfruit_bookshelf', 'whimsyitems:furniture_jungle_bookshelf', 'whimsyitems:furniture_mahogany_bookshelf', 'whimsyitems:furniture_mangrove_bookshelf', 'whimsyitems:furniture_oak_bookshelf', 'whimsyitems:furniture_palm_bookshelf', 'whimsyitems:furniture_pine_bookshelf', 'whimsyitems:furniture_redwood_bookshelf', 'whimsyitems:furniture_spirit_bookshelf', 'whimsyitems:furniture_spruce_bookshelf', 'whimsyitems:furniture_sycamore_bookshelf', 'whimsyitems:furniture_warped_bookshelf', 'whimsyitems:furniture_willow_bookshelf']
ServerEvents.tags('item', event => { WHIMSY_BOOKSHELVES.forEach(id => event.add('c:bookshelves', id)) })
ServerEvents.tags('block', event => { WHIMSY_BOOKSHELVES.forEach(id => event.add('c:bookshelves', id)) })
