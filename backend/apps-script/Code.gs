/**
 * PowerMatch — applications → Google Sheet.
 * Paste this into the sheet's Apps Script editor (Extensions → Apps Script) and deploy as a
 * Web app (Execute as: Me, Who has access: Anyone). Setup steps: docs/BACKEND-SETUP.md.
 *
 * The secret is NOT in this file: set it in Project Settings → Script properties as
 *   SECRET = <same value as APPS_SCRIPT_SECRET in Vercel>
 * Requests without the right secret are refused, so the public URL can't be used to spam the sheet.
 */
const SHEET_NAME = 'Ansøgninger';
const HEADERS = ['Tidspunkt', 'Navn', 'Email', 'Telefon', 'Alder', 'Erfaring (år)', 'LinkedIn', 'CV', 'Side', 'Variant', 'Kilde'];
const COL_LINKEDIN = 7;
const COL_CV = 8;

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty('SECRET');
    if (!secret || data.secret !== secret) return out_({ ok: false, error: 'unauthorized' });

    const lock = LockService.getScriptLock();
    lock.waitLock(20000); // two applications at the same moment must not overwrite each other
    try {
      const sheet = getSheet_();
      sheet.appendRow([
        new Date(),
        text_(data.fullName),
        text_(data.email),
        text_(data.phone),
        Number(data.age) || '',
        Number(data.salesExperience),
        data.linkedin ? 'LinkedIn' : '',
        data.cvUrl ? 'Åbn CV' : '',
        text_(data.site),
        text_(data.variant),
        text_(data.source),
      ]);
      const row = sheet.getLastRow();
      if (data.cvUrl) link_(sheet.getRange(row, COL_CV), 'Åbn CV', data.cvUrl);
      if (data.linkedin) link_(sheet.getRange(row, COL_LINKEDIN), 'LinkedIn', data.linkedin);
    } finally {
      lock.releaseLock();
    }
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  }
}

// Visiting the URL in a browser shows this (useful to check the deployment works).
function doGet() {
  return out_({ ok: true, service: 'powermatch-applications' });
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

// Applicant text starting with = + - @ would be run as a formula; a leading ' keeps it plain text.
function text_(v) {
  v = v == null ? '' : String(v);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function link_(range, label, url) {
  range.setRichTextValue(SpreadsheetApp.newRichTextValue().setText(label).setLinkUrl(url).build());
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
