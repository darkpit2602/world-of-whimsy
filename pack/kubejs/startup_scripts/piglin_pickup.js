// The server runs with the mobGriefing game rule off, so creepers and endermen leave builds alone. These mobs are let
// off it, because the rule also stops things players need:
// - piglin: picking up gold (bartering).
// - zombified piglin: going for turtle eggs, which is what draws them into a gold farm. As in the normal game, they
//   can also trample the eggs and pick up dropped items.
const GRIEFING_ALLOWED = ['minecraft:piglin', 'minecraft:zombified_piglin']

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.EntityMobGriefingEvent', e => {
  if (e.entity && GRIEFING_ALLOWED.includes(String(e.entity.type))) e.setCanGrief(true)
})
