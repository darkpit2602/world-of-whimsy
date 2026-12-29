// Fire protection in FTB claims (by levi for rain, 2026-12-23).
// Puts out minecraft:fire in every claimed chunk within about 5 seconds (1 second until 2026-12-29). Safe because doFireTick is false, so fire never burns blocks.
// Fire on netherrack or magma stays lit, so fireplaces work.
// It looks at each loaded claimed chunk's scheduled block ticks, because fire always has one. It loads no chunks.
// It also turns on FTB Chunks fire_spread_protection (fire from outside a claim).
// CF_TEST is one empty far-away chunk that counts as claimed, for tests without a real base.
// To undo: delete this file, set fire_spread_protection to false in config/ftbchunks-world.snbt,
// run "kubejs reload server-scripts". The FTB setting goes back at the next restart.

const CF_API = Java.loadClass('dev.ftb.mods.ftbchunks.api.FTBChunksAPI')
const CF_Config = Java.loadClass('dev.ftb.mods.ftbchunks.FTBChunksWorldConfig')
const CF_TEST = { dim: 'minecraft:overworld', x: 970, z: 970 }
const CF_CYCLE = 100
const CF_FIRE = 'Block{minecraft:fire}'
const CF_KEEP = ['Block{minecraft:netherrack}', 'Block{minecraft:magma_block}']

let cfClaims = []
let cfReady = false
let cfErrors = 0
let cfOut = 0
let cfMs = 0, cfWorst = 0, cfTicks = 0, cfLoaded = 0

function cfRefresh(server) {
  let list = [{ level: server.overworld(), x: CF_TEST.x, z: CF_TEST.z }]
  let levels = {}
  server.getAllLevels().forEach(l => { levels[String(l.dimension)] = l })
  CF_API.api().getManager().getAllClaimedChunks().forEach(c => {
    let p = c.getPos()
    let level = levels[String(p.dimension().location())]
    if (level) list.push({ level: level, x: p.x(), z: p.z() })
  })
  cfClaims = list
}

function cfCheck(c) {
  let chunk = c.level.getChunkSource().getChunkNow(c.x, c.z)
  if (chunk == null) return
  cfLoaded++
  let ticks = chunk.getBlockTicks()
  if (ticks.count() == 0) return
  let found = []
  ticks.getAll().forEach(t => { if (String(t.type()) == CF_FIRE) found.push(t.pos()) })
  found.forEach(pos => {
    if (String(c.level.getBlockState(pos).getBlock()) != CF_FIRE) return
    let under = String(c.level.getBlockState(pos.below()).getBlock())
    if (CF_KEEP.indexOf(under) >= 0) return
    c.level.removeBlock(pos, false)
    cfOut++
    if (cfOut <= 20 || cfOut % 100 == 0) console.info('[claim_fire] put out fire at ' + pos.getX() + ' ' + pos.getY() + ' ' + pos.getZ() + ' in ' + c.level.dimension + ' (total ' + cfOut + ')')
  })
}

ServerEvents.tick(event => {
  if (cfErrors > 5) return
  let server = event.server
  let start = Date.now()
  try {
    if (!cfReady) {
      cfReady = true
      if (!CF_Config.FIRE_SPREAD_PROTECTION.get()) CF_Config.FIRE_SPREAD_PROTECTION.set(true)
      cfRefresh(server)
      console.info('[claim_fire] watching ' + (cfClaims.length - 1) + ' claimed chunks, FTB fire setting ' + CF_Config.FIRE_SPREAD_PROTECTION.get() + ', refresh ' + (Date.now() - start) + ' ms')
    } else if (server.tickCount % 200 == 0) cfRefresh(server)
    for (let i = server.tickCount % CF_CYCLE; i < cfClaims.length; i += CF_CYCLE) cfCheck(cfClaims[i])
  } catch (x) {
    cfErrors++
    console.warn('[claim_fire] ' + x)
  }
  let ms = Date.now() - start
  cfMs += ms
  cfWorst = Math.max(cfWorst, ms)
  cfTicks++
  if (cfTicks == 600) console.info('[claim_fire] cost over 600 ticks: average ' + (cfMs / 600).toFixed(3) + ' ms, worst ' + cfWorst + ' ms, loaded claims per cycle ' + Math.round(cfLoaded / 30))
})
