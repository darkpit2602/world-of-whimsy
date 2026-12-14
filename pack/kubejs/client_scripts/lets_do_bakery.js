// Let's Do Bakery's Caking Station, hidden in JEI: the Whimsy Caking Station stands in for it
// (server_scripts/lets_do_bakery.js takes its recipe away and says why).
RecipeViewerEvents.removeEntries('item', event => {
  try { event.remove('bakery:baker_station') } catch (err) { console.warn('lets do bakery: ' + err) }
})
