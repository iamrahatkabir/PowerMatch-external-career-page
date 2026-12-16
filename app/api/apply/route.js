// POST /api/apply — receives the application form (multipart, sent by components/LandingPage.jsx),
// stores the CV in Cloudflare R2 and appends a row (with a signed CV link) to the Google Sheet.
// Responses: 200 {ok:true} | 400 {error:'validation', fields:[...]} | 405 | 502 {error:'server'}.
import { randomUUID } from 'node:crypto';
import { putObject } from '@/lib/server/r2';
import { makeCvLink } from '@/lib/server/cvLink';
import { appendToSheet } from '@/lib/server/sheet';

export const runtime = 'nodejs';
export const maxDuration = 30;

const MAX_CV_BYTES = 4 * 1024 * 1024; // same limit as the form
const CV_TYPES = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

// Same rule as the form: accept "linkedin.com/in/x" without scheme, force https, host must be linkedin.com.
function normalizeLinkedIn(raw) {
  let v = String(raw || '').trim().replace(/^https?:\/\//i, '').replace(/^\/+/, '');
  if (!v) return null;
  try {
    const host = new URL('https://' + v).hostname.toLowerCase();
    return host === 'linkedin.com' || host.endsWith('.linkedin.com') ? 'https://' + v : null;
  } catch { return null; }
}

function safeFilename(name, ext) {
  const base = String(name || 'cv')
    .replace(/[Ææ]/g, 'ae').replace(/[Øø]/g, 'oe').replace(/[Åå]/g, 'aa').normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/\.[^.]*$/, '').replace(/[^A-Za-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 80) || 'cv';
  return `${base}.${ext}`;
}

export async function POST(req) {
  let form;
  try { form = await req.formData(); } catch { return json({ error: 'bad_request' }, 400); }
  const get = (k, max = 300) => String(form.get(k) ?? '').trim().slice(0, max);

  const fullName = get('fullName', 120);
  const email = get('email', 200);
  const phone = get('phone', 40);
  const age = parseInt(get('age', 3), 10);
  const exp = parseInt(get('salesExperience', 3), 10);
  const linkedinRaw = get('linkedin', 300);
  const file = form.get('resume');
  const hasFile = file && typeof file === 'object' && typeof file.arrayBuffer === 'function' && file.size > 0;

  // ---- server-side validation (mirrors the form's pmRules) ----
  const bad = [];
  if (fullName.length < 2) bad.push('fullName');
  if (!EMAIL.test(email)) bad.push('email');
  if (phone.replace(/\D/g, '').length < 8) bad.push('phone');
  if (!(age >= 16 && age <= 99)) bad.push('age');
  if (!(exp >= 0 && exp <= 50)) bad.push('salesExperience');
  let linkedin = '';
  let ext = '';
  if (hasFile) {
    ext = String(file.name || '').toLowerCase().split('.').pop();
    if (!CV_TYPES[ext] || file.size > MAX_CV_BYTES) bad.push('resume');
  } else {
    linkedin = normalizeLinkedIn(linkedinRaw);
    if (!linkedin) bad.push(linkedinRaw ? 'linkedin' : 'resume');
  }
  if (bad.length) return json({ error: 'validation', fields: bad }, 400);
  if (linkedinRaw && !linkedin) linkedin = normalizeLinkedIn(linkedinRaw) || '';

  const origin = process.env.SITE_URL || new URL(req.url).origin;

  try {
    // 1) CV → R2 (private bucket)
    let cvUrl = '';
    if (hasFile) {
      const now = new Date();
      const key = `cv/${now.toISOString().slice(0, 7)}/${randomUUID()}/${safeFilename(file.name, ext)}`;
      await putObject(key, new Uint8Array(await file.arrayBuffer()), CV_TYPES[ext], file.name);
      cvUrl = makeCvLink(origin, key);
    }
    // 2) Row → Google Sheet
    await appendToSheet({
      fullName, email, phone, age, salesExperience: exp, linkedin, cvUrl,
      site: get('site', 40), variant: get('variant', 4), source: get('source', 200),
    });
    return json({ ok: true });
  } catch (err) {
    // Log the failure, never the applicant's data.
    console.error('[api/apply]', err && err.message ? err.message : err);
    return json({ error: 'server' }, 502);
  }
}

export function GET() {
  return json({ error: 'Method not allowed' }, 405);
}
