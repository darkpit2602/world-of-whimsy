// Cozy Cafe's Plating Station, hidden in JEI: the Whimsy Plating Stations stand in for it
// (server_scripts/cozy_cafe.js takes its recipe away and says why).
RecipeViewerEvents.removeEntries('item', event => {
  try { event.remove('cozycafe:plating_station') } catch (err) { console.warn('cozy cafe: ' + err) }
})
