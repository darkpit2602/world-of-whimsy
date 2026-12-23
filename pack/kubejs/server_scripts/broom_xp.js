// Whirling Broom XP (by levi for rain, 2026-12-22).
// Reliquified Ars Nouveau 0.8.2 forgot the broom's XP source (GitHub issue #27).
// This gives 1 relic XP per second of moving flight, like the old Whirlisprig Broom.
// Cost: no tick handler. A check runs once a second per rider, only while someone rides a broom.
// To undo: delete this file and run "kubejs reload server-scripts". Delete it when the mod fixes the bug.

const BXP_Broom = Java.loadClass('it.hurts.shatterbyte.reliquified_ars_nouveau.entities.WhirlingBroomEntity')
const BXP_Item = Java.loadClass('it.hurts.shatterbyte.reliquified_ars_nouveau.items.WhirlingBroomItem')
const BXP_Player = Java.loadClass('net.minecraft.server.level.ServerPlayer')
const BXP_TICKS = 20
const BXP_MIN_DIST_SQ = 1 // blocks moved in one second, squared

const BXP_TAG = 'broom_xp_ride' // newest check on this broom; an older one (from before a reload) stops itself
let bxpErrors = 0
let bxpGiven = 0

function bxpError(where, x) {
  bxpErrors++
  if (bxpErrors <= 5) console.warn('[broom_xp] ' + where + ': ' + x)
}

function bxpIsRide(inv, slot, id) {
  let stack = inv.getItem(slot)
  return stack.getItem() instanceof BXP_Item && String(BXP_Item.ensureStackId(stack)) == id
}

// Looks in the last known slot first.
function bxpFindSlot(inv, id, last) {
  if (last >= 0 && bxpIsRide(inv, last, id)) return last
  for (let i = 0; i < inv.getContainerSize(); i++) {
    if (bxpIsRide(inv, i, id)) return i
  }
  return -1
}

// Returns false when the ride is over.
function bxpStep(ride) {
  let player = ride.player
  let broom = ride.broom
  if (player.isRemoved() || broom.isRemoved() || player.getVehicle() != broom) return false
  if (String(broom.getPersistentData().getString(BXP_TAG)) != ride.token) return false
  let dx = broom.getX() - ride.x
  let dy = broom.getY() - ride.y
  let dz = broom.getZ() - ride.z
  if (dx * dx + dy * dy + dz * dz < BXP_MIN_DIST_SQ) return true
  ride.x = broom.getX()
  ride.y = broom.getY()
  ride.z = broom.getZ()
  let inv = player.getInventory()
  ride.slot = bxpFindSlot(inv, ride.id, ride.slot)
  if (ride.slot < 0) {
    if (!ride.warned) { ride.warned = true; bxpError('ride', 'no broom item with id "' + ride.id + '"') }
    return true
  }
  let stack = inv.getItem(ride.slot)
  let data = stack.getItem().getRelicData(player, stack)
  if (data.isMaxLevel()) return false
  data.getLevelingData().addExperience('broom', 'flight', 1)
  bxpGiven++
  if (bxpGiven == 1) console.info('[broom_xp] first XP given, broom now has ' + data.getLevelingData().getExperience())
  return true
}

function bxpSchedule(ride) {
  ride.server.scheduleInTicks(BXP_TICKS, () => bxpRun(ride))
}
function bxpRun(ride) {
  let go = false
  try { go = bxpStep(ride) } catch (x) { bxpError('ride', x) }
  if (go) bxpSchedule(ride)
}
function bxpStart(player, broom) {
  let token = String(Date.now()) + '-' + Math.floor(Math.random() * 1000000)
  broom.getPersistentData().putString(BXP_TAG, token)
  bxpSchedule({
    server: player.getServer(), player: player, broom: broom, slot: -1, token: token,
    // getForgePersistentData: KubeJS keeps its own separate data under getPersistentData.
    id: String(broom.getForgePersistentData().getString('ran_whirling_broom_stack_id')),
    x: broom.getX(), y: broom.getY(), z: broom.getZ()
  })
}

function bxpMount(e) {
  if (!e.isMounting()) return
  let broom = e.getEntityBeingMounted()
  if (!(broom instanceof BXP_Broom)) return
  let player = e.getEntityMounting()
  if (player instanceof BXP_Player) bxpStart(player, broom)
}
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.EntityMountEvent', e => {
  try { bxpMount(e) } catch (x) { bxpError('mount', x) }
})

// Runs once per load: continues current rides, and tests the XP code on a COPY of one broom.
function bxpInit(server) {
  let tested = false
  let rides = 0
  server.getPlayerList().getPlayers().forEach(p => {
    if (p.getVehicle() instanceof BXP_Broom) { bxpStart(p, p.getVehicle()); rides++ }
    if (tested) return
    let inv = p.getInventory()
    for (let i = 0; i < inv.getContainerSize(); i++) {
      if (!(inv.getItem(i).getItem() instanceof BXP_Item)) continue
      let id = String(BXP_Item.ensureStackId(inv.getItem(i)))
      let found = bxpFindSlot(inv, id, -1)
      let copy = inv.getItem(i).copy()
      let data = copy.getItem().getRelicData(p, copy)
      let before = data.getLevelingData().getExperience()
      data.getLevelingData().addExperience(1)
      let after = copy.getItem().getRelicData(p, copy).getLevelingData().getExperience()
      console.info('[broom_xp] self-test on a copy: slot ' + i + '=' + found + ', max level ' + data.isMaxLevel() + ', XP ' + before + ' -> ' + after)
      tested = true
      break
    }
  })
  console.info('[broom_xp] ready, rides in progress: ' + rides + ', self-test ran: ' + tested)
}
let bxpServer = Java.loadClass('net.neoforged.neoforge.server.ServerLifecycleHooks').getCurrentServer()
if (bxpServer != null) bxpServer.scheduleInTicks(20, () => {
  try { bxpInit(bxpServer) } catch (x) { bxpError('init', x) }
})

