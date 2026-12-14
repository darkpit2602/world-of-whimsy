// Antarchy balance (2026-12-09, Juliet: make the Overworld mantis spawns "EXTREMELY rare").
// Spawn weight can't go below 1, and the Alpha Mantis (420 hp mini-boss) is already at 1, so 3 out of 4
// of its natural Overworld spawns are cancelled here: about 1 in 2,000 night monsters.
// Elythia spawns and spawn eggs are untouched. Weights: kubejs/data/antarchy/neoforge/biome_modifier/mantis_spawns.json
EntityEvents.checkSpawn('antarchy:alpha_mantis', event => {
  if (String(event.level.dimension) != 'minecraft:overworld') return
  var type = String(event.type)
  if (type != 'NATURAL' && type != 'CHUNK_GENERATION') return
  if (Math.random() < 0.75) event.cancel()
})
