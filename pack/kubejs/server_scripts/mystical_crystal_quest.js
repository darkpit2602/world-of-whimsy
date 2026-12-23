// Mystical Agriculture "Infusion Crystal" quest fix (by levi for rain, 2026-12-22).
// The Tiered Crystals mod (matc) disables the mysticalagriculture:infusion_crystal recipe, so the quest could not be
// completed, and it blocked Prudentium and all later quests. This makes the quest ask for matc:inferium_crystal.
// It changes only the loaded quest in memory. It runs at script load, at server start and at each login (cheap; it
// does nothing if the quest is already fixed), so it also survives a quest reload. No timers.
// To undo: delete this file. The original quest returns when the quests load again.

const MCQ_File = Java.loadClass('dev.ftb.mods.ftbquests.quest.ServerQuestFile')
const MCQ_ItemTask = Java.loadClass('dev.ftb.mods.ftbquests.quest.task.ItemTask')
const MCQ_OLD = 'mysticalagriculture:infusion_crystal'
const MCQ_NEW = 'matc:inferium_crystal'

function mcqApply(where) {
  try {
    let file = MCQ_File.INSTANCE
    if (file == null) return
    let fixed = 0
    let already = 0
    file.getSubmitTasks().forEach(task => {
      if (!(task instanceof MCQ_ItemTask)) return
      let id = String(task.getItemStack().getId())
      if (id == MCQ_NEW) already++
      if (id != MCQ_OLD) return
      task.setStackAndCount(Item.of(MCQ_NEW), 1)
      if (String(task.getItemStack().getId()) == MCQ_NEW && task.test(Item.of(MCQ_NEW))) fixed++
      else console.warn('[mystical_crystal_quest] the change did not work')
    })
    if (fixed > 0 || where != 'login') console.info('[mystical_crystal_quest] ' + where + ': fixed ' + fixed + ', already fixed ' + already)
  } catch (x) {
    console.warn('[mystical_crystal_quest] ' + where + ': ' + x)
  }
}

ServerEvents.loaded(event => { mcqApply('server start') })
PlayerEvents.loggedIn(event => { mcqApply('login') })
mcqApply('script load')
