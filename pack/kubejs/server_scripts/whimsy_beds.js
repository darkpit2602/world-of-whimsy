// Whimsy furniture beds replace vanilla beds (Juliet, 2026-12-02: "also hide vanilla beds"). The single, double and bunk
// beds of the Whimsy furniture line (Whimsy Items, furniture_<wood>_*_bed) sleep and set spawn like beds, so the 16
// vanilla beds lose their recipes (and their dyeing recipes) here and are hidden in JEI
// (client_scripts/whimsy_beds.js). Beds already placed, and the ones villages are built with, keep working.
const VANILLA_BEDS = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray', 'light_gray', 'cyan',
  'purple', 'blue', 'brown', 'green', 'red', 'black'].map(colour => 'minecraft:' + colour + '_bed')

ServerEvents.recipes(event => {
  VANILLA_BEDS.forEach(id => event.remove({ output: id }))
})
