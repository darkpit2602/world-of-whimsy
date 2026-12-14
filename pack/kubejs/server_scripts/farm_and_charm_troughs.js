// Farm & Charm's feeding trough and water trough are hidden in favour of Whimsy 4H's feeders and water trough (Juliet,
// 2026-12-11). Farm & Charm stays installed, so troughs already placed keep working. The pet bowl stays.
// This file takes their recipes away; client_scripts/farm_and_charm_troughs.js hides them in JEI.
const FARM_AND_CHARM_TROUGHS = ['farm_and_charm:feeding_trough', 'farm_and_charm:water_trough']

ServerEvents.recipes(event => {
  FARM_AND_CHARM_TROUGHS.forEach(id => event.remove({ output: id }))
})
