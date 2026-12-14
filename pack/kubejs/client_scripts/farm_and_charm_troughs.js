// Farm & Charm's feeding trough and water trough are hidden in favour of Whimsy 4H's feeders and water trough (Juliet,
// 2026-12-11: "hide the farm and charm troughs in favor of ours, so players dont get confused"). Farm & Charm stays
// installed, so troughs already placed keep working and kept animals still eat and drink at them (4H's feeding/).
// The pet bowl stays: it is where dogs and cats get their dog and cat food.
// The "Feed & Water" quest asks for a Long Feed Trough and a Water Trough instead (chapters/lets_do_farm.snbt).
// This file hides them in JEI; server_scripts/farm_and_charm_troughs.js takes their recipes away.
const FARM_AND_CHARM_TROUGHS_HIDDEN = ['farm_and_charm:feeding_trough', 'farm_and_charm:water_trough']

RecipeViewerEvents.removeEntries('item', event => {
  FARM_AND_CHARM_TROUGHS_HIDDEN.forEach(id => { try { event.remove(id) } catch (err) { console.warn('farm_and_charm troughs: ' + err) } })
})
