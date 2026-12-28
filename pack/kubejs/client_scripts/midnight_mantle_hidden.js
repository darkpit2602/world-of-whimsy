// The Midnight Mantle (Relics) is removed, hidden in JEI (Juliet, 2026-12-28: see server_scripts/no_midnight_mantle.js).
// Whimsy Items deletes the ones players have.
RecipeViewerEvents.removeEntries('item', event => {
  try { event.remove('relics:midnight_mantle') } catch (err) { console.warn('midnight mantle hidden: ' + err) }
})
