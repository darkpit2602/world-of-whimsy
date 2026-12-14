// Vanilla beds hidden in JEI: the Whimsy furniture beds replace them (server_scripts/whimsy_beds.js says why).
const VANILLA_BEDS = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray', 'light_gray', 'cyan',
  'purple', 'blue', 'brown', 'green', 'red', 'black'].map(colour => 'minecraft:' + colour + '_bed')

RecipeViewerEvents.removeEntries('item', event => {
  VANILLA_BEDS.forEach(id => { try { event.remove(id) } catch (err) { console.warn('whimsy beds: ' + err) } })
})
