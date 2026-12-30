// Croptopia's caramel can be eaten (Juliet, 2026-12-30: a player couldn't). Croptopia makes it a plain ingredient, not food.
// As filling as a cookie. A startup script, so the player's own game knows it too.
ItemEvents.modification(event => {
  event.modify('croptopia:caramel', item => {
    item.setFood(2, 0.1)
  })
})
