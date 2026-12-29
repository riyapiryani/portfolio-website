// Guest book backend. Paste into Extensions > Apps Script inside a Google Sheet.
const SHEET_NAME = 'notes';
const DRINKS = ['latte', 'cortado', 'coldbrew'];

// Run this once from the editor to create the sheet.
function setup() {
  const ss = SpreadsheetApp.getActive();
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['date', 'name', 'note', 'drink', 'show']);
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(3, 420);
  }
}

// Sends the site the notes that are still ticked, newest first.
function doGet() {
  const sheet = SpreadsheetApp.getActive().getSheetByName(SHEET_NAME);
  const notes = sheet.getDataRange().getValues().slice(1)
    .filter((row) => row[4] === true)
    .slice(-60)
    .reverse()
    .map((row) => ({ name: String(row[1]), note: String(row[2]), drink: String(row[3]) }));
  return json({ ok: true, notes });
}

// Saves a new note and shows it right away. Untick 'show' to hide one.
function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.website) return json({ ok: true }); // hidden field that only bots fill in
  const note = clean(p.note, 180);
  if (!note) return json({ ok: false });
  if (hasLink(note) || hasLink(String(p.name || ''))) return json({ ok: false, reason: 'link' });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const cache = CacheService.getScriptCache();
    const recent = Number(cache.get('recent') || 0);
    if (recent >= 20) return json({ ok: false }); // slows down floods
    cache.put('recent', String(recent + 1), 600);

    const sheet = SpreadsheetApp.getActive().getSheetByName(SHEET_NAME);
    const drink = DRINKS.indexOf(p.drink) >= 0 ? p.drink : DRINKS[0];
    sheet.appendRow([new Date(), clean(p.name, 40), note, drink, true]);
    sheet.getRange(sheet.getLastRow(), 5).insertCheckboxes();
  } finally {
    lock.releaseLock();
  }
  return json({ ok: true });
}

// Blocks web addresses, which is what most spam is after.
function hasLink(text) {
  return /https?:|www\.|[a-z0-9-]+\.(com|net|org|io|co|ru|xyz|info|ly)\b/i.test(text);
}

// Trims, limits length, and stops text from running as a spreadsheet formula.
function clean(value, max) {
  const text = String(value || '').trim().slice(0, max);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
