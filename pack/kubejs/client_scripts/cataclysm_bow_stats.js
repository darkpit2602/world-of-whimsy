// Cataclysm's Cursed Bow lists no damage of its own: its arrows carry it (cataclysm-common.toml, cursed_bow_damage).
// Juan, 2026-12-22: "it does not show stats". Keep the number in step with that setting.
ItemEvents.modifyTooltips(event => {
  event.add('cataclysm:cursed_bow', [
    Text.of('When fully drawn:').gray(),
    Text.of(' 8 Phantom Arrow Damage').darkGreen(),
    Text.of(' 3 Phantom Arrows per shot').darkGreen()
  ])
})
