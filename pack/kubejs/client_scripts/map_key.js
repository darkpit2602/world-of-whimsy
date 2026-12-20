// One big map (Juliet, 2026-12-19): Xaero's World Map is gone and FTB Chunks' map opens with M. The pack's default keys
// say so (config/defaultoptions/keybindings.txt), but Default Options skips keys a player already has saved, and the
// pack used to ship this one with no key. So players from before this change get M here, once, and only if the map has
// no key: a key they chose stays. The marker file keeps a player who clears the key later from getting M back.
// Voice chat mutes the microphone with M by default, so opening the map would mute too: that moves to F8, if still on M.
ClientEvents.loggedIn(event => {
  if (!Platform.isLoaded('ftbchunks')) return
  try {
    const marker = 'kubejs/config/map_key_set.json'
    if (JsonIO.readJson(marker) != null) return
    const Minecraft = Java.loadClass('net.minecraft.client.Minecraft')
    const KeyMapping = Java.loadClass('net.minecraft.client.KeyMapping')
    const InputConstants = Java.loadClass('com.mojang.blaze3d.platform.InputConstants')
    const options = Minecraft.getInstance().options
    let changed = false
    for (let key of options.keyMappings) {
      if (key.getName() == 'key.ftbchunks.map' && key.isUnbound()) {
        key.setKey(InputConstants.getKey('key.keyboard.m'))
        changed = true
      }
      if (key.getName() == 'key.mute_microphone' && key.saveString() == 'key.keyboard.m') {
        key.setKey(InputConstants.getKey('key.keyboard.f8'))
        changed = true
      }
    }
    if (changed) {
      KeyMapping.resetMapping()
      options.save()
    }
    JsonIO.write(marker, { done: true })
  } catch (err) {
    console.warn('map key: ' + err)
  }
})
