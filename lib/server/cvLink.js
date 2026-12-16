// Secret signed links to CVs, as written into the Google Sheet:
//   https://<site>/api/cv?k=<object key, base64url>&s=<HMAC-SHA256 signature>
// The signature (CV_LINK_SECRET) makes links unguessable and tamper-proof. Links don't expire,
// but each click only gets a 5-minute R2 download URL. Rotating CV_LINK_SECRET kills all links.
import { createHmac, timingSafeEqual } from 'node:crypto';

function secret() {
  const s = process.env.CV_LINK_SECRET;
  if (!s || s.length < 32) throw new Error('CV_LINK_SECRET missing or shorter than 32 chars');
  return s;
}
const sign = (key) => createHmac('sha256', secret()).update(key).digest('base64url');

export function makeCvLink(origin, key) {
  const k = Buffer.from(key, 'utf8').toString('base64url');
  return `${origin.replace(/\/+$/, '')}/api/cv?k=${k}&s=${sign(key)}`;
}

// Returns the object key if the link is genuine, else null.
export function verifyCvLink(k, s) {
  if (!k || !s) return null;
  let key;
  try { key = Buffer.from(k, 'base64url').toString('utf8'); } catch { return null; }
  if (!key.startsWith('cv/')) return null;
  const a = Buffer.from(sign(key));
  const b = Buffer.from(String(s));
  return a.length === b.length && timingSafeEqual(a, b) ? key : null;
}
