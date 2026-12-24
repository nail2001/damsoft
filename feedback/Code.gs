/**
 * Receives the messages from the "Did you like it?" box on the games' pages (docs/feedback.js).
 * It lives inside a Google Sheet of DAMSoft's account: see README.md. Each message is a new row and an email.
 *
 * @OnlyCurrentDoc
 */
const GAMES = ['anotherschoolday', 'spacemagpie', 'powdermonkey', 'oddblocks', 'rollorspin'];
const LIKED = ['yes', 'so-so', 'no', ''];
const LANGUAGES = ['en', 'es', 'ca'];
const LONGEST = 1000;
const ROWS_A_DAY = 300;   // more than this in a day is somebody playing tricks
const EMAILS_A_DAY = 20;

function doPost(request) {
  try {
    const m = JSON.parse(request.postData.contents);
    // people don't see this field: only programs that fill in everything do
    if (m.website) return answer(true);
    const text = String(m.text || '').trim().slice(0, LONGEST);
    if (!GAMES.includes(m.game) || !LIKED.includes(m.liked) || !LANGUAGES.includes(m.language) || (!text && !m.liked)) return answer(false);
    const email = String(m.email || '').trim();
    if (email && (email.length > 200 || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(email))) return answer(false);

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    let today;
    try {
      today = countToday();
      if (today > ROWS_A_DAY) return answer(false);
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
      if (sheet.getLastRow() === 0) sheet.appendRow(['Date', 'Game', 'Liked it', 'Message', 'Language', 'Email for a reply']);
      // the apostrophe keeps a message such as "=1+1" as text, never a formula
      sheet.appendRow([new Date(), m.game, m.liked, text ? "'" + text : '', m.language, email ? "'" + email : '']);
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }
    if (today <= EMAILS_A_DAY) tell(m, text, email);
    return answer(true);
  } catch (error) {
    console.error(error);
    return answer(false);
  }
}

/** How many messages have come today, this one included. */
function countToday() {
  const kept = PropertiesService.getScriptProperties();
  const day = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  const [last, count] = (kept.getProperty('today') || ' 0').split(' ');
  const now = last === day ? Number(count) + 1 : 1;
  kept.setProperty('today', day + ' ' + now);
  return now;
}

/** An email to the sheet's owner; replying to it writes to the player, if they gave their email. The message is saved even if this fails. */
function tell(m, text, email) {
  try {
    const mail = {
      to: Session.getEffectiveUser().getEmail(),
      subject: 'A message about ' + m.game + (email ? ' (wants a reply)' : ''),
      body: 'Liked it: ' + (m.liked || '(not said)') + '\nLanguage: ' + m.language + '\nReply to: ' + (email || '(no email)') + '\n\n' + (text || '(no message)')
    };
    if (email) mail.replyTo = email;
    MailApp.sendEmail(mail);
  } catch (error) {
    console.error(error);
  }
}

function answer(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
