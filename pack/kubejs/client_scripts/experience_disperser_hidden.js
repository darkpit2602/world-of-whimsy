// The Experience Disperser (Relics) is removed, hidden in JEI (Juan, 2026-12-27: docs/balance/experience-disperser-2026-12.md).
// Whimsy Items deletes the ones players have.
RecipeViewerEvents.removeEntries('item', event => {
  try { event.remove('relics:experience_disperser') } catch (err) { console.warn('experience disperser hidden: ' + err) }
})
