// Vanilla Delights: pack rules (Juliet, 2026-12-02: "food only"). Details: workspace/display-vanilla-delight-compat.md.
//
// Its Modular and Patterned Cabinets and Modular Stove were taken out for the Whimsy Kitchen until 2026-12-29, when
// Juliet asked for the duplicates back. Its 36 legacy stone stoves, cabinets and cutting boards have no recipes, so
// they stay hidden in JEI (client_scripts/vanilla_delight.js).
//
// The Modular Cutting Board stays (a real Farmer's Delight cutting board that takes the look of its planks, and the
// patterns it finds in dungeon, mineshaft, pyramid, stronghold and mansion chests go on it). Its recipe was the same
// as Farmer's Delight's cutting board, so it now has an iron nugget in place of the top stick:
// kubejs/data/vanilladelight/recipe/furniture/modular_cutting_board.json.
//
// Butter: the pack already has Farm & Charm's (the one Bakery, Candlelight and the quests use) and Croptopia's, so
// Vanilla Delights' butter loses its recipe and the other two count as `c:foods/butter` for its Milky Pumpkin.
ServerEvents.recipes(event => {
  event.remove({ id: 'vanilladelight:butter' })
})

ServerEvents.tags('item', event => {
  ['farm_and_charm:butter', 'croptopia:butter'].forEach(id => {
    try { event.add('c:foods/butter', id) } catch (err) { console.warn('vanilla delight: c:foods/butter <- ' + id + ': ' + err) }
  })
  event.remove('c:foods/butter', 'vanilladelight:butter')
})
