// GET /api/cv?k=…&s=… — the "Åbn CV" link in the Google Sheet. Verifies the signature,
// then redirects to a 5-minute R2 download URL. Invalid/tampered links get a 404.
import { verifyCvLink } from '@/lib/server/cvLink';
import { presignGet } from '@/lib/server/r2';

export const runtime = 'nodejs';

const NO_CACHE = { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex, nofollow' };

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  let key = null;
  try { key = verifyCvLink(searchParams.get('k'), searchParams.get('s')); } catch (err) {
    console.error('[api/cv]', err.message);
    return new Response('Serverfejl.', { status: 500, headers: NO_CACHE });
  }
  if (!key) return new Response('Linket er ugyldigt.', { status: 404, headers: { ...NO_CACHE, 'Content-Type': 'text/plain; charset=utf-8' } });
  try {
    const url = await presignGet(key, 300);
    return new Response(null, { status: 302, headers: { ...NO_CACHE, Location: url } });
  } catch (err) {
    console.error('[api/cv]', err.message);
    return new Response('Serverfejl.', { status: 500, headers: NO_CACHE });
  }
}
