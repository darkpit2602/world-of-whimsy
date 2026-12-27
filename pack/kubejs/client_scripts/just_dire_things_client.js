// The Block Swappers can't be crafted (server_scripts/just_dire_things.js), so JEI doesn't offer them.
RecipeViewerEvents.removeEntries('item', event => {
  ['justdirethings:blockswappert1', 'justdirethings:blockswappert2'].forEach(id => { try { event.remove(id) } catch (err) { console.warn('just dire things: ' + err) } })
})
