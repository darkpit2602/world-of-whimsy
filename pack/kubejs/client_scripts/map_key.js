// Which key opens which map (Juliet, 2026-12-20: "people want the xeros map back"). Xaero's World Map is the big map
// again and opens with M; FTB Chunks' map, for land claims, opens from the FTB button in the inventory.
// Pack 0.2.14 gave M to the FTB map, so a player who has both on M loses it from the FTB one. Voice chat also mutes the
// microphone with M by default, so opening the map would mute too: that moves to F8. Runs once per player (the marker
// file), and only touches keys that are still on M.
// Top-level functions and var on purpose: const inside the event's try block broke this script in 0.2.14 ("redeclaration").
var MAP_KEY_MARKER = 'kubejs/config/map_key_set_2.json'

function mapKeyFind(keys, name) {
  for (var i = 0; i < keys.length; i++) {
    if (String(keys[i].getName()) == name) return keys[i]
  }
  return null
}

function mapKeyOnM(key) {
  return key != null && String(key.saveString()) == 'key.keyboard.m' && String(key.getKeyModifier()) == 'NONE'
}

// returns whether a key changed; toKey turns a key's name into the game's key
function mapKeyFix(keys, toKey) {
  var changed = false
  var ftb = mapKeyFind(keys, 'key.ftbchunks.map')
  var mute = mapKeyFind(keys, 'key.mute_microphone')
  if (mapKeyOnM(mapKeyFind(keys, 'gui.xaero_open_map')) && mapKeyOnM(ftb)) {
    ftb.setKey(toKey('key.keyboard.unknown'))
    changed = true
  }
  if (mapKeyOnM(mute)) {
    mute.setKey(toKey('key.keyboard.f8'))
    changed = true
  }
  return changed
}

function mapKeyRun() {
  if (JsonIO.readJson(MAP_KEY_MARKER) != null) return
  var mc = Java.loadClass('net.minecraft.client.Minecraft').getInstance()
  var inputs = Java.loadClass('com.mojang.blaze3d.platform.InputConstants')
  if (mapKeyFix(mc.options.keyMappings, name => inputs.getKey(name))) {
    Java.loadClass('net.minecraft.client.KeyMapping').resetMapping()
    mc.options.save()
  }
  JsonIO.write(MAP_KEY_MARKER, { done: true })
}

ClientEvents.loggedIn(event => {
  try {
    mapKeyRun()
  } catch (err) {
    console.warn('map key: ' + err)
  }
})
