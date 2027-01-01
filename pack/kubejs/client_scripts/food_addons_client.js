// The five Farmer's Delight add-ons of 2026-12-30 (Juliet): crops the pack already has, hidden in JEI.
// Their wild plants are off and their recipes take the pack's own crop: kubejs/data/youkaisfeasts and
// kubejs/data/ubesdelight. The pack's crops: Veggies Delight garlic, Croptopia ginger, Adorable Hamster Pets
// cucumber, Vinery red and white grapes.
var FOOD_ADDONS_HIDDEN = ['ubesdelight:garlic', 'ubesdelight:garlic_crate', 'ubesdelight:wild_garlic',
  'ubesdelight:ginger', 'ubesdelight:ginger_crate', 'ubesdelight:wild_ginger',
  'youkaisfeasts:cucumber', 'youkaisfeasts:cucumber_seeds', 'youkaisfeasts:cucumber_crate', 'youkaisfeasts:wild_cucumber',
  'youkaisfeasts:red_grape', 'youkaisfeasts:red_grape_seeds', 'youkaisfeasts:red_grape_crate', 'youkaisfeasts:wild_red_grape',
  'youkaisfeasts:white_grape', 'youkaisfeasts:white_grape_seeds', 'youkaisfeasts:white_grape_crate', 'youkaisfeasts:wild_white_grape']
RecipeViewerEvents.removeEntries('item', event => {
  FOOD_ADDONS_HIDDEN.forEach(id => { try { event.remove(id) } catch (err) { console.warn('food add-ons: ' + err) } })
})
