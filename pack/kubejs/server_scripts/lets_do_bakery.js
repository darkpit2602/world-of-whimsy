// Let's Do Bakery: its Caking Station is shown in our look (Juliet, 2026-12-01: "the lets do cake station could also
// be redone in our style"). Whimsy Items' kitchen_<set>_caking_station is the same thing to Bakery (its block class,
// its block entity: tools on top, the cake built above) and is crafted the way Bakery's was, in the set's materials.
// So Bakery's own station loses its recipe here and is hidden in JEI (client_scripts/lets_do_bakery.js); ones
// already placed keep working.
ServerEvents.recipes(event => {
  event.remove({ output: 'bakery:baker_station' })
})
