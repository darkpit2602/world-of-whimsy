// TrashSlot: T hid the trash can whenever it was pressed (or typed) in an inventory. The pack's default keys clear it
// (config/defaultoptions/keybindings.txt), but Default Options skips keys a player already has saved, so players from
// before pack 0.2.12 are fixed here: if the key is still T, it's cleared. A player who wants a key can pick any but T.
// Without the key a hidden can couldn't come back, so it's also switched back on in the screens TrashSlot shows it in
// by default. TrashSlot reads its file when the first inventory opens, which is after this.
ClientEvents.loggedIn(event => {
  if (!Platform.isLoaded('trashslot')) return
  try {
    const Minecraft = Java.loadClass('net.minecraft.client.Minecraft')
    const KeyMapping = Java.loadClass('net.minecraft.client.KeyMapping')
    const InputConstants = Java.loadClass('com.mojang.blaze3d.platform.InputConstants')
    const options = Minecraft.getInstance().options
    let cleared = false
    for (let key of options.keyMappings) {
      if (key.getName() == 'key.trashslot.toggle' && key.saveString() == 'key.keyboard.t') {
        key.setKey(InputConstants.UNKNOWN)
        cleared = true
      }
    }
    if (!cleared) return
    KeyMapping.resetMapping()
    options.save()

    const file = 'TrashSlotSaveState.json'
    const state = JsonIO.readJson(file)
    if (state == null || !state.has('cachedSettings')) return
    const screens = state.getAsJsonObject('cachedSettings')
    const base = 'net/minecraft/client/gui/screens/inventory/'
    ;['InventoryScreen', 'CraftingScreen', 'ContainerScreen', 'ContainerScreen_large'].forEach(name => {
      if (screens.has(base + name)) screens.getAsJsonObject(base + name).addProperty('isEnabled', true)
    })
    JsonIO.write(file, state)
  } catch (err) {
    console.warn('trash slot key: ' + err)
  }
})
