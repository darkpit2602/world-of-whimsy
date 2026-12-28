// The Midnight Mantle (Relics) is out of the game (Juliet, 2026-12-28). This keeps its constellation stars from appearing.
// A star explodes when it is removed from the world. The Beyond hits back at any attacker that isn't a living creature,
// so a star whose owner was gone was hit by its own explosion, which removed it again, and so on without end: it killed
// Juliet 90 times in half a second and crashed the server (relics 0.12.10, the_beyond 1.0.2).
// Whimsy Items deletes the mantles players have (sets/DisperserRemoval).

const NMM_Star = Platform.isLoaded('relics')
  ? Java.loadClass('it.hurts.sskirillss.relics.entities.relic.midnight_mantle.ConstellationStarEntity') : null

let nmmBlocked = 0

if (NMM_Star != null) {
  NativeEvents.onEvent('net.neoforged.neoforge.event.entity.EntityJoinLevelEvent', e => {
    if (!(e.getEntity() instanceof NMM_Star)) return
    e.setCanceled(true)
    nmmBlocked++
    if (nmmBlocked <= 5) console.info('[no_midnight_mantle] kept a constellation star out of the world')
  })
}
