// A chat line when mail lands in your mailbox (Juliet, 2026-12-20: "i want people to get a notif in chat when mail is
// delivered to them"). Envelope (the pigeon mail mod) tells scripts about every drop-off just before the mail goes in.
// This only listens: it returns nothing, so the delivery itself goes on as usual.

var MailBoxBlocks = Java.loadClass('io.github.mortuusars.envelope.world.mail.dropoff.BlockDropOffHandler')
var MailPlayerAddress = Java.loadClass('io.github.mortuusars.envelope.world.mail.address.type.PlayerAddress')

function mailChatPlayers(server) {
  return server.getPlayerList().getPlayers()
}

function mailChatTell(player, message) {
  player.sendSystemMessage(message)
}

function mailChatMessage(context) {
  if (context.isReturned()) {
    return Component.gold('✉ Mail you sent came back to your mailbox.')
  }
  return Component.gold("✉ You've got mail from ").append(context.getOrigin().getComponent().copy().yellow()).append(Component.gold('!'))
}

// Mail goes to a player's name, which means their own mailbox, or straight to a mailbox's address
function mailChatDropOff(context) {
  var target = context.getTarget()
  var service = context.getService()
  mailChatPlayers(context.getLevel().getServer()).forEach(player => {
    var box = service.getKnownPlayers().getDefaultAddressOf(new MailPlayerAddress(player))
    if (!box.isPresent() || !(box.get().equals(target) || new MailPlayerAddress(player).equals(target))) return
    // A full or missing mailbox sends the mail back, so nothing arrives
    var inbox = MailBoxBlocks.getInboxByAddress(service, box.get())
    if (!inbox.isPresent() || inbox.get().isInboxFull()) return
    mailChatTell(player, mailChatMessage(context))
  })
}

EnvelopeEvents.handleMailDropOff(event => {
  try {
    mailChatDropOff(event.getContext())
  } catch (e) {
    console.error('mail_chat: ' + e)
  }
})
