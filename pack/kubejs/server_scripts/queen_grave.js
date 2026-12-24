// Queen arena graves (by levi for rain, 2026-12-23).
// The Queen's floor plates flip, which can break a grave or leave it out of reach.
// When a player dies inside the arena, their grave moves to open ground at the south entrance.
// The FTB death marker (and recovery compass) move with it. The player gets a chat line and a private Xaero waypoint.
// Cost: no tick handler. This runs only when a player dies, and stops at the first line outside Thoraxis.
// If no safe spot is found, the grave stays where the Gravestone mod put it.
// To undo: delete this file and run "kubejs reload server-scripts".

const QG_Cage = Java.loadClass('com.craisinlord.antarchy.content.worldgen.thoraxis.QueenCageLayout')
const QG_Grave = Java.loadClass('de.maxhenkel.gravestone.tileentity.GraveStoneTileEntity')
const QG_BlockPos = Java.loadClass('net.minecraft.core.BlockPos')
const QG_Blocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
const QG_Direction = Java.loadClass('net.minecraft.core.Direction')
const QG_GlobalPos = Java.loadClass('net.minecraft.core.GlobalPos')
const QG_ResourceKey = Java.loadClass('net.minecraft.resources.ResourceKey')
const QG_Registries = Java.loadClass('net.minecraft.core.registries.Registries')
const QG_Location = Java.loadClass('net.minecraft.resources.ResourceLocation')
const QG_Component = Java.loadClass('net.minecraft.network.chat.Component')
const QG_Optional = Java.loadClass('java.util.Optional')

const QG_DIM = 'antarchy:thoraxis'
const QG_KEY = QG_ResourceKey.create(QG_Registries.DIMENSION, QG_Location.parse(QG_DIM))
const QG_SOUTH = 74 // blocks from the arena center to the south entrance

// Columns near the entrance, nearest first.
const QG_COLUMNS = []
for (let dx = -4; dx <= 4; dx++) for (let dz = -2; dz <= 6; dz++) QG_COLUMNS.push([dx, dz])
QG_COLUMNS.sort((a, b) => (a[0] * a[0] + a[1] * a[1]) - (b[0] * b[0] + b[1] * b[1]))

function qgFindGrave(level, from, id) {
  for (let up = 0; up <= 80; up++) {
    let pos = from.above(up)
    let be = level.getBlockEntity(pos)
    if (be instanceof QG_Grave && String(be.getDeath().getId()) == id) return pos
  }
  return null
}

function qgFindSpot(level, cage) {
  for (let c of QG_COLUMNS) {
    for (let y = 10; y >= 4; y--) {
      let pos = new QG_BlockPos(cage.centerX() + c[0], y, cage.centerZ() + QG_SOUTH + c[1])
      if (!level.getBlockState(pos).isAir() || !level.getBlockState(pos.above()).isAir()) continue
      let floor = level.getBlockState(pos.below())
      if (floor.isAir()) continue
      if (floor.isFaceSturdy(level, pos.below(), QG_Direction.UP) && !(level.getBlockEntity(pos.below()) instanceof QG_Grave)) return pos
      break
    }
  }
  return null
}

// Removes a grave block without dropping its items.
function qgErase(level, pos) {
  level.removeBlockEntity(pos)
  level.setBlockAndUpdate(pos, QG_Blocks.AIR.defaultBlockState())
}

function qgMove(level, death) {
  let cage = QG_Cage.containing(level, death.getPosX(), death.getPosY(), death.getPosZ())
  if (cage == null || death.getAllItems().isEmpty()) return null
  let id = String(death.getId())
  let old = qgFindGrave(level, death.getBlockPos(), id)
  if (old == null) return null
  let spot = qgFindSpot(level, cage)
  if (spot == null) {
    console.warn('[queen_grave] no safe spot at the south entrance, grave ' + id + ' stays at ' + old.toShortString())
    return null
  }
  level.setBlockAndUpdate(spot, level.getBlockState(old))
  let be = level.getBlockEntity(spot)
  if (!(be instanceof QG_Grave)) {
    level.setBlockAndUpdate(spot, QG_Blocks.AIR.defaultBlockState())
    console.warn('[queen_grave] could not place grave ' + id)
    return null
  }
  be.setDeath(death)
  qgErase(level, old)
  // The Gravestone mod puts dirt under a floating grave.
  if (String(level.getBlockState(old.below())) == 'Block{minecraft:dirt}') level.setBlockAndUpdate(old.below(), QG_Blocks.AIR.defaultBlockState())
  console.info('[queen_grave] moved grave ' + id + ' of ' + death.getPlayerName() + ' from ' + old.toShortString() + ' to ' + spot.toShortString())
  return spot
}

NativeEvents.onEvent('lowest', 'de.maxhenkel.gravestone.corelib.death.PlayerDeathEvent', e => {
  if (String(e.getDeath().getDimension()) != QG_DIM) return
  try {
    let player = e.getPlayer()
    let spot = qgMove(player.serverLevel(), e.getDeath())
    if (spot == null) return
    // One tick later: the game writes its own death location at the end of the death.
    player.getServer().scheduleInTicks(1, () => {
      try {
        let x = spot.getX(), y = spot.getY(), z = spot.getZ()
        player.setLastDeathLocation(QG_Optional.of(QG_GlobalPos.of(QG_KEY, spot)))
        player.sendSystemMessage(QG_Component.literal("Your grave was moved to the arena's south entrance: " + x + ' ' + y + ' ' + z))
        player.sendSystemMessage(QG_Component.literal('xaero-waypoint:Grave:G:' + x + ':' + y + ':' + z + ':10:false:0:Internal-dim%antarchy$thoraxis-waypoints'))
      } catch (x2) {
        console.error('[queen_grave] marker: ' + x2)
      }
    })
  } catch (x1) {
    console.error('[queen_grave] ' + x1)
  }
})
