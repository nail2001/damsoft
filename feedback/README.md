# Messages from players

Each game's page has a "Did you like it?" box. `docs/feedback.js` sends it to `Code.gs`, a Google Apps Script inside a
Google Sheet of DAMSoft's account, which adds a row and sends an email (20 a day at most). Nobody else sees the messages.

What is sent: the game, the page's language, "liked it" (yes, so-so, no) the text and, only if they want a reply,
their email. Replying to the email that comes in writes to the player, from DAMSoft's account.
It is what the games' privacy policies say: change both together. Messages are deleted from the sheet within two years.

## Setting it up (once, signed in as DAMSoft)
1. Make a new sheet at https://sheets.new and call it "DAMSoft messages".
2. Extensions → Apps Script. Replace what is there with `Code.gs` and save.
3. Deploy → New deployment → type "Web app". Execute as: **Me**. Who has access: **Anyone**. Deploy, and allow it.
4. Copy the web app's address (it ends in `/exec`) into `SEND_TO` in `docs/feedback.js`.

After changing `Code.gs`: Deploy → Manage deployments → edit → New version, so the address stays the same.
