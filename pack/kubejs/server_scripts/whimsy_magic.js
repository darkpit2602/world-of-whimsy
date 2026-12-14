// World of Whimsy: early-game magic (Iron's Spells balance report, 2026-11-22, option 2).
// Every player starts with 200 max mana instead of Iron's 100. Mana refills at 2% of the maximum per second,
// so this doubles a new mage's pool and refill, and adds only about 10% for a late-game mage with ~1,000 mana.
// Set on every login and respawn, because the attribute's base value lives on the player entity.
// Delete this file to go back to Iron's 100.
const WHIMSY_BASE_MANA = 200

function whimsySetBaseMana(player) {
  player.server.runCommandSilent(`attribute ${player.username} irons_spellbooks:max_mana base set ${WHIMSY_BASE_MANA}`)
}

PlayerEvents.loggedIn(event => whimsySetBaseMana(event.player))
PlayerEvents.respawned(event => whimsySetBaseMana(event.player))
