// Pauses Sable's physics in dimensions that never have moving structures (Rain's lag plan, item A3, 2026-12-29).
// Sable runs 2 physics steps a tick in every dimension, even empty ones: about 2 ms a tick over 22 dimensions.
// The museum's balloons fly only where the camp stands (the Overworld); boss_pockets is kept to be safe.
// A new mod with airships, or a camp in another dimension, needs its dimension added to SP_KEEP.
// To undo: delete this file and restart, or run "execute in <dimension> run sable paused false" for each one.

const SP_KEEP = ['minecraft:overworld', 'whimsymuseum:boss_pockets']
let spDone = false

ServerEvents.tick(event => {
  if (spDone) return
  spDone = true
  let n = 0
  event.server.getAllLevels().forEach(l => {
    let id = String(l.dimension)
    if (SP_KEEP.indexOf(id) >= 0) return
    event.server.runCommandSilent('execute in ' + id + ' run sable paused true')
    n++
  })
  console.info('[sable_pause] asked Sable to pause ' + n + ' dimensions')
})
