/**
 * PowerMatch — applications → Google Sheet.
 * Paste this into the sheet's Apps Script editor (Extensions → Apps Script) and deploy as a
 * Web app (Execute as: Me, Who has access: Anyone). Setup steps: docs/BACKEND-SETUP.md.
 *
 * The secret is NOT in this file: set it in Project Settings → Script properties as
 *   SECRET = <same value as APPS_SCRIPT_SECRET in Vercel>
 * Requests without the right secret are refused, so the public URL can't be used to spam the sheet.
 *
 * Layout = the old salg.powermatch.dk workbook (template: backend/sheet-template/). Each site's
 * applications go to its own tab (TABS below). Values are written by HEADER NAME (row 1), so HR can
 * reorder columns or add their own (Status, notes…); columns the form doesn't fill stay untouched.
 */

// site (sent by the website) → tab. Headers/dropdown are only used if the tab doesn't exist yet.
const TABS = {
  'sales': {
    name: 'Ansøgninger',
    headers: ['Status', 'Tidspunkt', 'Navn', 'Email', 'Telefon', 'Alder', 'Erfaring salg (år)',
      'CV (Supabase path)', 'LinkedIn', 'Erfaring byggeri (år)', 'Kilde'],
    status: ['Samtale 1', 'AFVIST', 'Duplikat', 'Remote kandidat'],
  },
  'remote-sales': {
    name: 'Remote Salg',
    headers: ['Status', 'Tidspunkt', 'Navn', 'Email', 'Telefon', 'Alder', 'Erfaring salg (år)', 'LinkedIn',
      'CV (Supabase path)', 'Kilde', 'Version (A/B/C)', 'Site'],
    status: ['Samtale 1', 'Afvis'],
  },
  'remote-screening': {
    name: 'Remote Screening',
    headers: ['Status', 'Tidspunkt', 'Navn', 'Email', 'Telefon', 'Alder', 'Erfaring salg (år)', 'LinkedIn',
      'CV (Supabase path)', 'Kilde', 'Version (A/B/C)', 'Site'],
    status: ['Samtale 1', 'Afvis'],
  },
};
const DEFAULT_SITE = 'sales';

// The form always fills these; the tab must have them (anything else is optional).
const REQUIRED = ['Tidspunkt', 'Navn', 'Email', 'Telefon', 'CV (Supabase path)', 'LinkedIn'];

// Header name → value from the website. Headers a tab doesn't have are skipped.
function values_(d) {
  const cv = url_(d.cvUrl);
  return {
    'Tidspunkt': new Date().toISOString(),
    'Navn': text_(d.fullName),
    'Email': text_(d.email),
    'Telefon': text_(d.phone),
    'Alder': d.age === '' || d.age == null ? '' : Number(d.age),
    'Erfaring salg (år)': d.salesExperience === '' || d.salesExperience == null ? '' : Number(d.salesExperience),
    // Same as the old sheet: a HYPERLINK formula (the URL is made by our own server, quotes escaped).
    'CV (Supabase path)': cv ? '=HYPERLINK("' + cv.replace(/"/g, '%22') + '")' : '',
    'LinkedIn': url_(d.linkedin),
    'Kilde': text_(d.source),
    'Version (A/B/C)': text_(d.variant),
    'Site': text_(d.site),
  };
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty('SECRET');
    if (!secret || data.secret !== secret) return out_({ ok: false, error: 'unauthorized' });

    const lock = LockService.getScriptLock();
    lock.waitLock(20000); // two applications at the same moment must not overwrite each other
    try {
      const tab = TABS[data.site] || TABS[DEFAULT_SITE];
      const sheet = getSheet_(tab);
      const header = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]
        .map(function (h) { return String(h).trim(); });
      const missing = REQUIRED.filter(function (k) { return header.indexOf(k) === -1; });
      if (missing.length) return out_({ ok: false, error: tab.name + ': missing columns: ' + missing.join(', ') });
      const vals = values_(data);
      const row = header.map(function (h) { return Object.prototype.hasOwnProperty.call(vals, h) ? vals[h] : ''; });
      sheet.appendRow(row);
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

// Finds the tab; if it's missing, creates it styled like the old workbook
// (cyan bold Arial header, frozen + filter, Status dropdown).
function getSheet_(tab) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(tab.name);
  if (!sheet) sheet = ss.insertSheet(tab.name);
  if (sheet.getLastRow() === 0) {
    const n = tab.headers.length;
    sheet.getRange(1, 1, 1, n).setValues([tab.headers])
      .setBackground('#00ffff').setFontFamily('Arial').setFontWeight('bold').setFontColor('#000000');
    sheet.setFrozenRows(1);
    sheet.getRange(1, 2, Math.max(sheet.getMaxRows(), 2), n - 1).createFilter();
    sheet.getRange(2, 1, Math.max(sheet.getMaxRows() - 1, 1), 1).setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(tab.status, true).setAllowInvalid(true).build());
  }
  return sheet;
}

// Applicant text starting with = + - @ would be run as a formula; a leading ' keeps it plain text
// (the ' is not shown in the cell). Also keeps phone numbers like +4512345678 as text.
function text_(v) {
  v = v == null ? '' : String(v);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

// Only accept real http(s) links (written by our own server); anything else is dropped.
function url_(v) {
  v = v == null ? '' : String(v).trim();
  return /^https?:\/\/\S+$/.test(v) ? v : '';
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
