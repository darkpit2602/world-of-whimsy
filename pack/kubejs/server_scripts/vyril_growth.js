// Vyril crops grow about three times as fast (Finn, 2026-12-25: "its too fucking slow ... the growing speed is
// incredibly slow ppl say").
// Every Mystical Agriculture crop grows at plain wheat speed, which for a few lone Vyril plants means an hour or more.
// On each of the crop's random growth ticks this script also has a 50% chance to move it up one stage. When it does,
// the normal growth step for that tick is skipped, so a single tick never moves it up twice.
// Not changed: every other crop, and the vanilla rule that a crop needs light 9 or more to grow.
// To undo: delete this file and run "kubejs reload server-scripts".

const VYRIL_EXTRA_GROWTH = 0.5

BlockEvents.randomTick('mysticalagriculture:vyril_crop', event => {
  const level = event.level
  const pos = event.block.pos
  const state = level.getBlockState(pos)
  const crop = state.block
  if (crop.isMaxAge(state) || level.getRawBrightness(pos, 0) < 9) return
  if (event.random.nextFloat() >= VYRIL_EXTRA_GROWTH) return
  level.setBlock(pos, crop.getStateForAge(crop.getAge(state) + 1), 2)
  event.cancel()
})
