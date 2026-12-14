// BetterNether creatures (2026-12-12).
// The hydrogen jellyfish has half a heart and blew up at up to strength 7 by size (TNT is 4, a charged creeper 6) when hit,
// breaking blocks, and spawned in groups of up to six in every BetterNether biome. It no longer explodes, and 3 of 4
// natural spawns are cancelled. Touching one still stings (3 damage).
LevelEvents.beforeExplosion(event => {
  var by = event.exploder
  if (by && String(by.type) == 'betternether:hydrogen_jellyfish') event.cancel()
})

EntityEvents.checkSpawn('betternether:hydrogen_jellyfish', event => {
  var type = String(event.type)
  if (type != 'NATURAL' && type != 'CHUNK_GENERATION') return
  if (Math.random() < 0.75) event.cancel()
})
