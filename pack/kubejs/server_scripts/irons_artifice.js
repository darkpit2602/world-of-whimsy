// World of Whimsy: Iron's Arms 'n Artifice tweaks (2026-12-09). Delete this file and /reload to undo.
// Gun stats, Illificer and pirate chances are in defaultconfigs/irons_artifice-server.toml.

// Bullets always shatter glass, glass panes and decorated pots (tag irons_artifice:always_break).
// On a shared server that would let anyone shoot out other players' windows, so the tag is emptied.
ServerEvents.tags('block', event => {
  event.removeAll('irons_artifice:always_break')
})

// Blackpowder from 2 charcoal alone: removed, so blackpowder always needs redstone (charcoal + redstone, or with gunpowder).
ServerEvents.recipes(event => {
  event.remove({ id: 'irons_artifice:blackpowder_from_charcoal' })
})
