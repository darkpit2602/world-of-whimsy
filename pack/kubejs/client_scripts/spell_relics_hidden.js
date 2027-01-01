// Relics of Reliquified Iron's Spells and artifacts that are left out, hidden in JEI (docs/balance/artifacts-and-spell-relics-2026-12.md).
// They are in no chest and no boss's loot. Hat of Omniscience does nothing yet in the mod itself; Artifacts' beef never runs out.
// Juliet took out the Dimension Key and Mirror of Transgression (free teleports, like the waystones) and Artifacts' Cowboy Hat (+40%
// mount speed, which counted in timed rodeo runs). Whimsy Buckaroo's own cowboy hats stay.
// Ring of Blades, the Galaxy Devourer Diadem and Pulsar Mantle were game breaking; Living Flesh, the Sealed Rapier and Ender Bow wait for
// lower numbers (Juliet, 2026-12-30).
RecipeViewerEvents.removeEntries('item', event => {
  for (const id of ['reliquified_irons_spells_and_spellbooks:sinner_crown', 'reliquified_irons_spells_and_spellbooks:ring_of_elusiveness',
    'reliquified_irons_spells_and_spellbooks:slicer', 'reliquified_irons_spells_and_spellbooks:cardiac_trap',
    'reliquified_irons_spells_and_spellbooks:flask_of_the_red_mist', 'reliquified_irons_spells_and_spellbooks:hat_of_omniscience',
    'reliquified_irons_spells_and_spellbooks:dimension_key', 'reliquified_irons_spells_and_spellbooks:mirror_of_transgression',
    'reliquified_irons_spells_and_spellbooks:ring_of_blades', 'reliquified_irons_spells_and_spellbooks:galaxy_devourer_diadem',
    'reliquified_irons_spells_and_spellbooks:pulsar_mantle', 'reliquified_irons_spells_and_spellbooks:living_flesh',
    'reliquified_irons_spells_and_spellbooks:sealed_rapier', 'reliquified_irons_spells_and_spellbooks:ender_bow',
    'artifacts:everlasting_beef', 'artifacts:eternal_steak', 'artifacts:cowboy_hat']) {
    try { event.remove(id) } catch (err) { console.warn('spell relics hidden: ' + err) }
  }
})
