// Cozy Cafe: its Plating Station is shown in our look (Juliet, 2026-12-10: "hide cozy cafe's own plating station").
// Whimsy Items' kitchen_<wood>_plating_station is the same thing to Cozy Cafe (its block class and block entity: the
// plate drawn on top) and is crafted from a Serving Plate and the matching kitchen counter, the way Cozy Cafe's own is
// a plate and a crafting table. So Cozy Cafe's station loses its recipe here and is hidden in JEI
// (client_scripts/cozy_cafe.js); ones already placed keep working.
ServerEvents.recipes(event => {
  event.remove({ output: 'cozycafe:plating_station' })
})
