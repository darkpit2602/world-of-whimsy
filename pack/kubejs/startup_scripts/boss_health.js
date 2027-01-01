// Boss health (2026-12-18, Juan): "lets only change health for now", so short fights last a little longer.
// The Ender Dragon was here (400, then 600) until 2026-12-30: Bosslike Ender Dragon sets her strength now.
// These two bosses have no health setting in any config. The others are in config/cataclysm-common.toml and
// config/antarchy/antarchy_mobs.toml. Damage and armour are the originals.
// Measured fights: docs/balance/boss-health-2026-12.md (repo).
// Delete this file and restart to undo it. A boss already in the world keeps the health it spawned with.
// An IIFE, because every startup script shares one scope with whimsy_balance.js.
(function () {
  var $Reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  var $RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
  var $Wither = Java.loadClass('net.minecraft.world.entity.boss.wither.WitherBoss')

  var HEALTH = {
    'cataclysm:coralssus': 260,        // 160
    'minecraft:wither': 450            // 300
  }

  // Armour, for a boss with no armour setting in any config. 2026-12-30, the owner of balance: "maybe add a little armor to the
  // bosses and reduce the health by a bit". The Echo of Tyros has 15 of his own.
  var ARMOUR = {
    'irons_spellbooks:fire_boss': 20
  }

  // How much the Wither heals while he is charging up, 10 health every half second.
  var WITHER_CHARGE_HEALING = 220

  NativeEvents.onEvent('net.neoforged.neoforge.event.entity.EntityAttributeModificationEvent', event => {
    var changed = 0
    var maxHealth = $Reg.ATTRIBUTE.getHolder($RL.parse('minecraft:generic.max_health')).get()
    Object.keys(HEALTH).forEach(boss => {
      try {
        var id = $RL.parse(boss)
        if (!$Reg.ENTITY_TYPE.containsKey(id)) return
        event.add($Reg.ENTITY_TYPE.get(id), maxHealth, HEALTH[boss])
        changed++
      } catch (err) {
        console.error('boss health: could not set ' + boss + ': ' + err)
      }
    })
    var armour = $Reg.ATTRIBUTE.getHolder($RL.parse('minecraft:generic.armor')).get()
    Object.keys(ARMOUR).forEach(boss => {
      try {
        var id = $RL.parse(boss)
        if ($Reg.ENTITY_TYPE.containsKey(id)) event.add($Reg.ENTITY_TYPE.get(id), armour, ARMOUR[boss])
      } catch (err) {
        console.error('boss armour: could not set ' + boss + ': ' + err)
      }
    })
    console.info('boss health: set ' + changed + ' of ' + Object.keys(HEALTH).length + ' bosses')
  })

  // A new Wither starts at a third of his health and heals 220 while charging, which used to fill him up. At 450 he
  // would begin the fight with 370, so he starts with 230 instead and is full when the fight begins.
  NativeEvents.onEvent('net.neoforged.neoforge.event.entity.EntityJoinLevelEvent', event => {
    var wither = event.getEntity()
    if (!(wither instanceof $Wither) || event.loadedFromDisk() || event.getLevel().isClientSide()) return
    if (wither.getInvulnerableTicks() > 0) wither.setHealth(wither.getMaxHealth() - WITHER_CHARGE_HEALING)
  })
})()
