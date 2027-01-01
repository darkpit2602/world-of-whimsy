// Ars Nouveau's mage fire burns out again (Kaze's report, 2027-01-01).
// Mage fire (ars_nouveau:magic_fire: Ignite + Sensitive, Flare, the Flaming Bracer) only ages while the game rule
// doFireTick is on. It is off here so that fire can't burn builds, so mage fire stayed lit for good.
// This puts it out about 8 to 15 seconds after it was first seen, in the chunks around every player, so old mage fire goes
// out as people come near it. Mage fire on netherrack or magma stays lit, as in claim_fire.js.
// Like claim_fire.js it looks at each chunk's scheduled block ticks, because mage fire always has one. It loads no chunks.
// To undo: delete this file and run "kubejs reload server-scripts".

var MF_FIRE = 'Block{ars_nouveau:magic_fire}'
var MF_KEEP = ['Block{minecraft:netherrack}', 'Block{minecraft:magma_block}']
var MF_RADIUS = 6   // chunks around each player
var MF_CYCLE = 100  // every chunk is looked at once in this many ticks
var MF_BURN = 160   // ticks a fire burns, at least, after it was first seen

var mfOffsets = []
for (var mfX = -MF_RADIUS; mfX <= MF_RADIUS; mfX++) for (var mfZ = -MF_RADIUS; mfZ <= MF_RADIUS; mfZ++) mfOffsets.push([mfX, mfZ])
var mfSeen = {}
var mfErrors = 0
var mfOut = 0
var mfMs = 0
var mfWorst = 0
var mfTicks = 0

function mfCheck(level, x, z, now) {
  var chunk = level.getChunkSource().getChunkNow(x, z)
  if (!chunk) return
  var ticks = chunk.getBlockTicks()
  if (ticks.count() == 0) return
  var found = []
  ticks.getAll().forEach(t => { if (String(t.type()) == MF_FIRE) found.push(t.pos()) })
  found.forEach(pos => {
    if (String(level.getBlockState(pos).getBlock()) != MF_FIRE) return
    if (MF_KEEP.indexOf(String(level.getBlockState(pos.below()).getBlock())) >= 0) return
    var where = pos.getX() + ' ' + pos.getY() + ' ' + pos.getZ() + ' in ' + level.dimension
    if (!mfSeen[where]) { mfSeen[where] = now; return }
    if (now - mfSeen[where] < MF_BURN) return
    delete mfSeen[where]
    level.removeBlock(pos, false)
    mfOut++
    if (mfOut <= 20 || mfOut % 100 == 0) console.info('[mage_fire] put out mage fire at ' + where + ' (total ' + mfOut + ')')
  })
}

ServerEvents.tick(event => {
  if (mfErrors > 5) return
  var now = event.server.tickCount
  var start = Date.now()
  try {
    event.server.getPlayerList().getPlayers().forEach(p => {
      var at = p.chunkPosition()
      for (var i = now % MF_CYCLE; i < mfOffsets.length; i += MF_CYCLE) mfCheck(p.level, at.x + mfOffsets[i][0], at.z + mfOffsets[i][1], now)
    })
    // forget fires that went out some other way
    if (now % 1200 == 0) Object.keys(mfSeen).forEach(k => { if (now - mfSeen[k] > 600) delete mfSeen[k] })
  } catch (x) {
    mfErrors++
    console.warn('[mage_fire] ' + x)
  }
  var ms = Date.now() - start
  mfMs += ms
  mfWorst = Math.max(mfWorst, ms)
  mfTicks++
  if (mfTicks == 600) console.info('[mage_fire] cost over 600 ticks: average ' + (mfMs / 600).toFixed(3) + ' ms, worst ' + mfWorst + ' ms')
})
