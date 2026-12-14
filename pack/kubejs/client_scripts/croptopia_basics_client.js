// Croptopia's basic ingredients, client side: hidden in JEI, since their recipes now make the pack's version
// (server_scripts/croptopia_basics.js says which). Delete to undo.
var CROPTOPIA_BASICS_HIDDEN = ['croptopia:butter', 'croptopia:flour', 'croptopia:dough', 'croptopia:cheese',
  'croptopia:salt', 'croptopia:milk_bottle', 'croptopia:bacon', 'croptopia:cooked_bacon']
RecipeViewerEvents.removeEntries('item', event => {
  CROPTOPIA_BASICS_HIDDEN.forEach(id => { try { event.remove(id) } catch (err) { console.warn('croptopia basics: ' + err) } })
})
