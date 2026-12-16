// Appends one application row to the Google Sheet via the Apps Script web app
// (backend/apps-script/Code.gs). Env: APPS_SCRIPT_URL, APPS_SCRIPT_SECRET.
export async function appendToSheet(row) {
  const { APPS_SCRIPT_URL, APPS_SCRIPT_SECRET } = process.env;
  if (!APPS_SCRIPT_URL || !APPS_SCRIPT_SECRET) throw new Error('Sheet is not configured (missing APPS_SCRIPT_* env vars)');
  const res = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret: APPS_SCRIPT_SECRET, ...row }),
    redirect: 'follow', // Apps Script answers via a 302 to googleusercontent.com
    signal: AbortSignal.timeout(20000),
  });
  let data = null;
  try { data = await res.json(); } catch { /* non-JSON → treated as failure below */ }
  if (!res.ok || !data || data.ok !== true) {
    throw new Error(`Sheet append failed: HTTP ${res.status} ${data && data.error ? data.error : ''}`.trim());
  }
}
