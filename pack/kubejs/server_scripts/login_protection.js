// Login protection (by levi for rain).
// After a player logs in, they take no damage and mobs do not target them.
// It ends at the first look, walk, attack or item/block use, or after 60 seconds.
// State is in memory only. Nothing is saved to player data, so a reload or
// restart can never leave a player stuck in god mode.

const LP_MAX_TICKS = 1200          // 60 seconds
const LP_MOVE_SQ = 2.25            // 1.5 blocks horizontal, squared
const LP_TURN_DEG = 2              // degrees of head rotation
const lpProtected = new Map()      // uuid string -> {p, x, z, yaw, pitch, ticks}

function lpKey(e) {
  if (!e) return null
  try { return String(e.getUUID()) } catch (x) {}
  try { return String(e.uuid) } catch (x) {}
  return null
}

function lpNum(p, getter, bean) {
  try { return Number(p[getter]()) } catch (x) {}
  return Number(p[bean])
}
function lpPos(p) {
  return {
    x: lpNum(p, 'getX', 'x'), z: lpNum(p, 'getZ', 'z'),
    yaw: lpNum(p, 'getYRot', 'yaw'), pitch: lpNum(p, 'getXRot', 'pitch')
  }
}

function lpEnd(uuid) {
  lpProtected.delete(uuid)
}

function lpIsProtected(entity) {
  if (lpProtected.size === 0 || !entity) return false
  return lpProtected.has(lpKey(entity))
}

function lpSafeK(fn) {
  return ev => { try { fn(ev) } catch (x) { lpProtected.clear(); console.warn('[login_protection] ' + x) } }
}

PlayerEvents.loggedIn(lpSafeK(event => {
  const p = event.player
  const k = lpKey(p)
  if (!k) return
  const pos = lpPos(p)
  lpProtected.set(k, { p: p, x: pos.x, z: pos.z, yaw: pos.yaw, pitch: pos.pitch, ticks: 0 })
}))

PlayerEvents.loggedOut(lpSafeK(event => {
  lpEnd(lpKey(event.player))
}))

ServerEvents.tick(lpSafeK(event => {
  if (lpProtected.size === 0) return
  lpProtected.forEach((s, uuid) => {
    const p = s.p
    s.ticks++
    let removed = false
    try { removed = p.isRemoved() } catch (x) {}
    if (s.ticks > LP_MAX_TICKS || removed) { lpEnd(uuid); return }
    const now = lpPos(p)
    if (isNaN(now.x) || isNaN(now.yaw)) { lpEnd(uuid); return }
    const dx = now.x - s.x
    const dz = now.z - s.z
    let dyaw = Math.abs(now.yaw - s.yaw) % 360
    if (dyaw > 180) dyaw = 360 - dyaw
    const dpitch = Math.abs(now.pitch - s.pitch)
    if (dx * dx + dz * dz > LP_MOVE_SQ || dyaw > LP_TURN_DEG || dpitch > LP_TURN_DEG) lpEnd(uuid)
  })
}))

// Every native handler is wrapped in try/catch. An uncaught error here
// propagates into the game tick and disconnects the player.
function lpSafe(fn) {
  return e => { try { fn(e) } catch (x) { lpProtected.clear(); console.warn('[login_protection] ' + x) } }
}
function lpCancel(e) {
  try { e.setCanceled(true); return } catch (x) {}
  e.canceled = true
}

// Block damage before it applies (no knockback, no on-hit effects). Void and /kill still work.
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent', lpSafe(e => {
  if (lpProtected.size === 0) return
  if (!lpIsProtected(e.getEntity())) return
  const src = String(e.getSource())
  if (src.indexOf('outOfWorld') >= 0 || src.indexOf('genericKill') >= 0) return
  lpCancel(e)
}))

// Mobs do not pick a protected player as target.
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingChangeTargetEvent', lpSafe(e => {
  if (lpProtected.size === 0) return
  if (lpIsProtected(e.getNewAboutToBeSetTarget())) lpCancel(e)
}))

// Any action ends protection.
const lpActionEvents = [
  'net.neoforged.neoforge.event.entity.player.AttackEntityEvent',
  'net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$RightClickItem',
  'net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$RightClickBlock',
  'net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$LeftClickBlock',
  'net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$EntityInteract'
]
lpActionEvents.forEach(cls => {
  NativeEvents.onEvent(cls, lpSafe(e => {
    if (lpProtected.size === 0) return
    const p = e.getEntity()
    if (p) lpEnd(lpKey(p))
  }))
})

console.info('[login_protection] loaded')
