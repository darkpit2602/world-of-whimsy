// Croptopia trims for World of Whimsy (feat/croptopia, 2026-11-25).
// Croptopia's duplicates of crops and sea food the pack already has are switched off: their worldgen,
// loot and sea drops by the datapack files in kubejs/data/croptopia, their seed recipes here, and
// their items hidden in JEI (client_scripts/croptopia_trims_client.js). Its fruit trees stay on (2026-11-29, Juliet);
// Productive Trees' matching fruit turns into Croptopia's (server_scripts/productivetrees_fruit_swap.js).
// Croptopia's own dishes still work: each recipe tag they use (Croptopia's old flat tags like c:lemons) also takes what the pack grows instead.
// Botany Pots: kubejs/data/croptopia/recipe/botanypots/crop and /tree hold the pots' recipes for the seeds and fruit trees the pack keeps
// (Croptopia's own, one folder up, are in Botany Pots' old format and stay switched off; its seeds had none; 2026-12-21).
// Delete this file, the client script and kubejs/data/croptopia to undo.

// Croptopia recipe tag -> the pack's own crops (Farmer's Delight, Let's Do, Veggies/Expanded Delight, Productive Trees...)
var CROPTOPIA_BRIDGES = {"c:tomatoes": ["#c:crops/tomato"], "c:onions": ["#c:crops/onion"], "c:cabbage": ["farmersdelight:cabbage"], "c:rice": ["#c:crops/rice"], "c:corn": ["#c:crops/corn"], "c:lettuce": ["#c:crops/lettuce"], "c:barley": ["#c:crops/barley"], "c:oat": ["#c:crops/oat"], "c:oats": ["#c:crops/oat"], "c:strawberries": ["#c:crops/strawberry"], "c:grapes": ["vinery:red_grape", "vinery:white_grape"], "c:hops": ["#c:crops/hops"], "c:garlic": ["#c:crops/garlic"], "c:bellpeppers": ["#c:crops/bellpepper"], "c:broccoli": ["#c:crops/broccoli"], "c:cauliflower": ["#c:crops/cauliflower"], "c:turnips": ["#c:crops/turnip"], "c:zucchini": ["#c:crops/zucchini"], "c:sweetpotatos": ["#c:crops/sweet_potato"], "c:asparagus": ["#c:crops/asparagus"], "c:peanuts": ["#c:crops/peanut"], "c:chile_peppers": ["#c:crops/chili_pepper"], "c:cranberries": ["expandeddelight:cranberries"], "c:cucumbers": ["#c:crops/cucumber"], "c:greenbeans": ["#c:crops/greenbean"], "c:blueberries": ["#c:fruits/blueberry"], "c:coffee_beans": ["herbalbrews:coffee_beans", "productivetrees:coffee_bean"], "c:tea_leaves": ["herbalbrews:green_tea_leaf"], "c:olives": ["#c:crops/olive"], "c:elderberries": ["#c:crops/elderberry"], "c:almonds": ["#c:crops/almond"], "c:apricots": ["#c:crops/apricot"], "c:avocados": ["#c:crops/avocado"], "c:bananas": ["#c:crops/banana", "#c:crops/red_banana"], "c:cashews": ["#c:crops/cashew"], "c:cherries": ["vinery:cherry", "#c:crops/black_cherry", "#c:crops/sour_cherry", "#c:crops/wild_cherry", "#c:crops/sparkling_cherry"], "c:cinnamon": ["expandeddelight:cinnamon_stick"], "c:coconuts": ["#c:crops/coconut"], "c:dates": ["#c:crops/date"], "c:figs": ["#c:crops/fig"], "c:grapefruits": ["#c:crops/grapefruit"], "c:kumquats": ["#c:crops/kumquat"], "c:lemons": ["#c:crops/lemon"], "c:limes": ["#c:crops/lime", "#c:crops/key_lime", "#c:crops/finger_lime"], "c:mangos": ["#c:crops/mango"], "c:nectarines": ["#c:crops/nectarine"], "c:nutmegs": ["#c:crops/nutmeg"], "c:oranges": ["#c:crops/orange"], "c:peaches": ["#c:crops/peach"], "c:pears": ["#c:crops/pear", "#c:crops/sand_pear"], "c:pecans": ["#c:crops/pecan"], "c:persimmons": ["#c:crops/persimmon"], "c:plums": ["#c:crops/plum", "#c:crops/cherry_plum"], "c:starfruits": ["#c:crops/starfruit"], "c:walnuts": ["#c:crops/walnut"], "c:tuna": ["aquaculture:tuna"], "c:crabs": ["crabbersdelight:crab"], "c:shrimp": ["crabbersdelight:shrimp"], "c:clams": ["crabbersdelight:clam"], "c:calamari": ["#c:foods/raw_squid"]}

// seed recipes of the switched-off crops (they would turn the pack's crops into Croptopia seeds)
var CROPTOPIA_REMOVED_RECIPES = ["croptopia:tomato_seed", "croptopia:onion_seed", "croptopia:cabbage_seed", "croptopia:rice_seed", "croptopia:corn_seed", "croptopia:lettuce_seed", "croptopia:barley_seed", "croptopia:oat_seed", "croptopia:strawberry_seed", "croptopia:grape_seed", "croptopia:hops_seed", "croptopia:garlic_seed", "croptopia:bellpepper_seed", "croptopia:broccoli_seed", "croptopia:cauliflower_seed", "croptopia:turnip_seed", "croptopia:zucchini_seed", "croptopia:sweetpotato_seed", "croptopia:asparagus_seed", "croptopia:peanut_seed", "croptopia:chile_pepper_seed", "croptopia:cranberry_seed", "croptopia:cucumber_seed", "croptopia:greenbean_seed", "croptopia:blueberry_seed", "croptopia:coffee_seed", "croptopia:tea_seed", "croptopia:olive_seed", "croptopia:elderberry_seed", "croptopia:cooked_calamari_from_glowing_calamari", "croptopia:cooked_calamari_from_smoking_glowing_calamari"]

// cooking recipes that ask for a switched-off item by id: take the tag instead
var CROPTOPIA_REPLACED_INPUTS = [["croptopia:popcorn_from_corn", "croptopia:corn", "#c:corn"], ["croptopia:popcorn_from_smoking_corn", "croptopia:corn", "#c:corn"], ["croptopia:raisins_from_grape", "croptopia:grape", "#c:grapes"], ["croptopia:raisins_from_smoking_grape", "croptopia:grape", "#c:grapes"], ["croptopia:baked_sweet_potato_from_sweetpotato", "croptopia:sweetpotato", "#c:sweetpotatos"], ["croptopia:baked_sweet_potato_from_smoking_sweetpotato", "croptopia:sweetpotato", "#c:sweetpotatos"], ["croptopia:cooked_tuna_from_tuna", "croptopia:tuna", "#c:tuna"], ["croptopia:cooked_tuna_from_smoking_tuna", "croptopia:tuna", "#c:tuna"], ["croptopia:cooked_shrimp_from_shrimp", "croptopia:shrimp", "#c:shrimp"], ["croptopia:cooked_shrimp_from_smoking_shrimp", "croptopia:shrimp", "#c:shrimp"], ["croptopia:cooked_calamari_from_calamari", "croptopia:calamari", "#c:calamari"], ["croptopia:cooked_calamari_from_smoking_calamari", "croptopia:calamari", "#c:calamari"]]

// Village farms (CTOV) still grow the switched-off Croptopia crops, and those had no seeds at all (Juliet, 2026-12-20:
// "i cant get bell papper seeds from the croptopia bell pepper"). One of them now crafts into what the pack plants for
// that crop. Olives and elderberries grow on Productive Trees' trees here: see CROPTOPIA_TREE_SWAPS.
var CROPTOPIA_SEED_SWAPS = {
  'croptopia:tomato': 'farmersdelight:tomato_seeds',
  'croptopia:onion': 'farmersdelight:onion',
  'croptopia:cabbage': 'farmersdelight:cabbage_seeds',
  'croptopia:rice': 'farmersdelight:rice',
  'croptopia:corn': 'farm_and_charm:kernels',
  'croptopia:lettuce': 'farm_and_charm:lettuce_seeds',
  'croptopia:barley': 'farm_and_charm:barley_seeds',
  'croptopia:oat': 'farm_and_charm:oat_seeds',
  'croptopia:strawberry': 'farm_and_charm:strawberry_seeds',
  'croptopia:grape': 'vinery:red_grape_seeds',
  'croptopia:hops': 'brewery:hops',
  'croptopia:garlic': 'veggiesdelight:garlic_clove',
  'croptopia:bellpepper': 'veggiesdelight:bellpepper_seeds',
  'croptopia:broccoli': 'veggiesdelight:broccoli_seeds',
  'croptopia:cauliflower': 'veggiesdelight:cauliflower_seeds',
  'croptopia:turnip': 'veggiesdelight:turnip_seeds',
  'croptopia:zucchini': 'veggiesdelight:zucchini_seeds',
  'croptopia:sweetpotato': 'veggiesdelight:sweet_potato',
  'croptopia:asparagus': 'expandeddelight:asparagus_seeds',
  'croptopia:peanut': 'expandeddelight:peanut',
  'croptopia:chile_pepper': 'expandeddelight:chili_pepper_seeds',
  'croptopia:cranberry': 'expandeddelight:cranberry_plant',
  'croptopia:cucumber': 'adorablehamsterpets:cucumber_seeds',
  'croptopia:greenbean': 'adorablehamsterpets:green_bean_seeds',
  'croptopia:blueberry': 'biomeswevegone:blueberries',
  'croptopia:coffee_beans': 'herbalbrews:coffee_beans',
  'croptopia:tea_leaves': 'herbalbrews:tea_blossom'
}

// The two crops that are trees here. A village's Croptopia olive could neither be planted nor become the tree's olive
// (Juliet, 2026-12-30). It now crafts into that olive, and two olives of either kind with any sapling craft into the tree's
// sapling, as Croptopia's own fruit trees do with their fruit.
var CROPTOPIA_TREE_SWAPS = {
  'olive': '#c:olives',
  'elderberry': '#c:elderberries'
}

ServerEvents.tags('item', event => {
  Object.keys(CROPTOPIA_BRIDGES).forEach(tag => {
    CROPTOPIA_BRIDGES[tag].forEach(entry => { try { event.add(tag, entry) } catch (err) { console.warn('croptopia trims: ' + tag + ' <- ' + entry + ': ' + err) } })
  })
})

ServerEvents.recipes(event => {
  CROPTOPIA_REMOVED_RECIPES.forEach(id => event.remove({ id: id }))
  CROPTOPIA_REPLACED_INPUTS.forEach(r => event.replaceInput({ id: r[0] }, r[1], r[2]))
  Object.keys(CROPTOPIA_SEED_SWAPS).forEach(id => {
    event.shapeless(CROPTOPIA_SEED_SWAPS[id], [id]).id('kubejs:croptopia_seeds/' + id.split(':')[1])
  })
  Object.keys(CROPTOPIA_TREE_SWAPS).forEach(name => {
    var fruit = CROPTOPIA_TREE_SWAPS[name]
    event.shapeless('productivetrees:' + name, ['croptopia:' + name]).id('kubejs:croptopia_trees/' + name)
    event.shapeless('productivetrees:' + name + '_sapling', [fruit, fruit, '#minecraft:saplings']).id('kubejs:croptopia_trees/' + name + '_sapling')
  })
})
