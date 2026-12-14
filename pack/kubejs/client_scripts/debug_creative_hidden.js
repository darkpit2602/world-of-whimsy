// Developer, debug and creative-only items, hidden in JEI (Juliet, 2026-12-11: hide both). None can be made in survival.
// They're still in the creative tabs for building and testing. Spawn eggs stay (Juliet's pick).
// More developer items are hidden by whimsy_balance_client.js (the Ace's Spell Utils example gear).
var DEBUG_HIDDEN = [
  // debug and developer tools
  'ae2:debug_card', 'ae2:debug_cube_gen', 'ae2:debug_energy_gen', 'ae2:debug_eraser', 'ae2:debug_item_gen',
  'ae2:debug_meteorite_placer', 'ae2:debug_phantom_node', 'ae2:debug_replicator_card', 'ae2:missing_content',
  'ars_nouveau:debug', 'ars_elemental:debug', 'irons_spellbooks:dev_staff', 'farmersdelight:debug_pumpkin_pie',
  'sophisticatedstorage:debug_tool', 'zerocore:debugtool',
  'sophisticatedbackpacks:infinity_upgrade', 'sophisticatedstorage:infinity_upgrade',
  'aces_spell_utils:example_chromatic_aberration', 'aces_spell_utils:example_dome', 'aces_spell_utils:example_ribbon',
  'aces_spell_utils:example_roar', 'aces_spell_utils:example_roar_ring', 'aces_spell_utils:example_trail',
  'aces_spell_utils:example_impact_frame_blue', 'aces_spell_utils:example_impact_frame_green',
  'aces_spell_utils:example_impact_frame_purple', 'aces_spell_utils:example_impact_frame_red',
  'aces_spell_utils:example_impact_frame_white', 'aces_spell_utils:example_impact_frame_white_aberration',
  // creative-only
  'ae2:creative_energy_cell', 'ae2:creative_storage_cell',
  'ars_nouveau:creative_source_jar', 'ars_nouveau:creative_spell_book',
  'bigreactors:basic_turbinecreativesteamgenerator', 'bigreactors:reinforced_reactorcreativewatergenerator',
  'bigreactors:reinforced_turbinecreativesteamgenerator',
  'create:creative_blaze_cake', 'create:creative_crate', 'create:creative_fluid_tank', 'create:creative_motor',
  'createaddition:creative_energy',
  'mekanism:creative_bin', 'mekanism:creative_chemical_tank', 'mekanism:creative_energy_cube',
  'mekanism:creative_fluid_tank',
  'mysticalagradditions:creative_essence',
  'oritech:creative_storage_block', 'oritech:creative_tank_block',
  'powah:energy_cell_creative',
  'vista:wave_gate_creative',
  'everythingcopper:command_block_copper_minecart'
]
RecipeViewerEvents.removeEntries('item', event => {
  DEBUG_HIDDEN.forEach(id => { try { event.remove(id) } catch (err) { console.warn('debug/creative hidden: ' + err) } })
})
