// Croptopia's basic ingredients (Juliet, 2026-12-11: making butter the Croptopia way should still work, it should just
// give the Farm & Charm butter). Croptopia's own recipes for them stay, but now make the pack's version, and its items
// are hidden in JEI (client_scripts/croptopia_basics_client.js):
//   butter -> Farm & Charm butter (already the pack's butter, see vanilla_delight.js), flour and dough -> Farm & Charm,
//   cheese -> Let's Do Meadow cheese slice, salt -> Expanded Delight salt, milk bottle -> Farmer's Delight,
//   bacon and cooked bacon -> Farmer's Delight.
// Croptopia's dishes ask for c:butters, c:flour, c:doughs, c:cheeses, c:salts and c:milks, so the pack's versions work in
// them (the last two get added below). The few that ask for Croptopia bacon by id take the bacon tags instead.
// Delete this file and the client script to undo.

var CROPTOPIA_BASICS = {
  'croptopia:butter': 'farm_and_charm:butter',
  'croptopia:flour': 'farm_and_charm:flour',
  'croptopia:dough': 'farm_and_charm:dough',
  'croptopia:cheese': 'meadow:cheese_slice',
  'croptopia:salt': 'expandeddelight:salt',
  'croptopia:milk_bottle': 'farmersdelight:milk_bottle',
  'croptopia:bacon': 'farmersdelight:bacon',
  'croptopia:cooked_bacon': 'farmersdelight:cooked_bacon'
}

// recipes that ask for these by id: take a tag the pack's version is in instead
var CROPTOPIA_BASICS_INPUTS = {
  'croptopia:bacon': '#c:foods/raw_bacon',
  'croptopia:cooked_bacon': '#c:foods/cooked_bacon',
  'croptopia:dough': '#c:doughs'
}

ServerEvents.tags('item', event => {
  event.add('c:salts', 'expandeddelight:salt')
  event.add('c:salt', 'expandeddelight:salt')
  event.add('c:milks', 'farmersdelight:milk_bottle')
  event.add('c:milk_bottles', 'farmersdelight:milk_bottle')
})

ServerEvents.recipes(event => {
  // Farmer's Delight smelts its own bacon; Croptopia's bacon smelting would only repeat it
  event.remove({ id: 'croptopia:cooked_bacon_from_bacon' })
  event.remove({ id: 'croptopia:cooked_bacon_from_smoking_bacon' })
  Object.keys(CROPTOPIA_BASICS).forEach(id => {
    try { event.replaceOutput({ output: id }, id, CROPTOPIA_BASICS[id]) } catch (err) { console.warn('croptopia basics: ' + id + ': ' + err) }
  })
  Object.keys(CROPTOPIA_BASICS_INPUTS).forEach(id => {
    try { event.replaceInput({ input: id }, id, CROPTOPIA_BASICS_INPUTS[id]) } catch (err) { console.warn('croptopia basics: ' + id + ': ' + err) }
  })
})
