// Mystical Agriculture balance (2026-12-09, Juliet's picks 1a 2a 4a 5a).
// The recipe changes are datapack overrides in kubejs/data/mysticalagriculture/recipe/.
// The Flight Augment has no recipe any more (jetpacks are the way to fly), so hide it from JEI.
RecipeViewerEvents.removeEntries('item', event => {
  try { event.remove('mysticalagriculture:flight_augment') } catch (err) { console.warn('mystical balance: ' + err) }
})
