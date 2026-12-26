// Our own Mystical Agriculture crops (made with Mystical Customization) join Mystical Agriculture's crop tag
// (Finn, 2026-12-25: AE2 Growth Accelerators did nothing for Entro and Vyril).
// Mystical Agriculture's own tag lists only its built-in crops, and it is what puts them in minecraft:crops, which
// AE2's ae2:growth_acceleratable (and other mods that look for crops) reads. Without this, accelerators skip them.
// Add any new crop from config/mysticalcustomization/crops/ here.

const WHIMSY_CUSTOM_CROPS = [
  'mysticalagriculture:entro_crop',
  'mysticalagriculture:vyril_crop'
]

ServerEvents.tags('block', event => {
  event.add('mysticalagriculture:crops', WHIMSY_CUSTOM_CROPS)
})
