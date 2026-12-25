# Messages from players

Each game's page has a feedback box, and each game a button that opens it (`#feedback`). `docs/feedback.js` sends it to `Code.gs`, a Google Apps Script inside a
Google Sheet of DAMSoft's account, which adds a row and sends an email (20 a day at most). Nobody else sees the messages.

What is sent: the game, the page's language, the kind of message (comment, feature request or bug), the text and, only if they want a reply,
their email. Replying to the email that comes in writes to the player, from DAMSoft's account.
It is what the games' privacy policies say: change both together. Messages are deleted from the sheet within two years.

## Setting it up (once, signed in as DAMSoft)
1. Make a new sheet at https://sheets.new and call it "DAMSoft messages".
2. Extensions → Apps Script. Replace what is there with `Code.gs` and save.
3. Deploy → New deployment → type "Web app". Execute as: **Me**. Who has access: **Anyone**. Deploy, and allow it.
4. Copy the web app's address (it ends in `/exec`) into `SEND_TO` in `docs/feedback.js`.

After changing `Code.gs`: Deploy → Manage deployments → edit → New version, so the address stays the same.

## Safety
This repository is public, and so is the web app's address: any visitor's browser needs it. It can only add a message;
it never shows any. The sheet stays private: never share it, and never write its address here. If someone sends rubbish,
Deploy → Manage deployments → archive stops the box at once. Treat links in messages as you would in any stranger's email.
