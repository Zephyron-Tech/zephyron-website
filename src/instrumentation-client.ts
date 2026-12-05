import { initBotId } from 'botid/client/core';

// Vercel BotID: an invisible challenge on the pages whose server action sends
// the contact form (a server action POSTs to the page's own path). The check
// itself runs in src/app/actions/contact.ts.
initBotId({
  protect: [
    { path: '/kontakt', method: 'POST' },
    { path: '/startup-support', method: 'POST' },
  ],
});
