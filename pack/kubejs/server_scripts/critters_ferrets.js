// Critters and Companions' ferrets hunt every chicken and rabbit in reach, a pet ferret included, so one in a barn would
// kill show animals (Whimsy 4H). They leave both alone here. To undo: delete this file.
const CF_CHICKEN = Java.loadClass('net.minecraft.world.entity.animal.Chicken')
const CF_RABBIT = Java.loadClass('net.minecraft.world.entity.animal.Rabbit')

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingChangeTargetEvent', e => {
  if (String(e.getEntity().getType()) != 'crittersandcompanions:ferret') return
  const target = e.getNewAboutToBeSetTarget()
  if (target instanceof CF_CHICKEN || target instanceof CF_RABBIT) e.setCanceled(true)
})
