// GET /api/cv?k=…&s=… — the CV link in the Google Sheet. Verifies the signature, then shows the CV
// IN THE BROWSER (no download):
//   .pdf  → redirect to a 5-min R2 URL forced to "inline" (browser's PDF viewer)
//   .docx → converted to HTML here (mammoth; the file never leaves our server) + "Download original"
//   other (.doc) → small page with a download button (browsers can't display old Word files)
// Add &download=1 to force a download. Invalid/tampered links get a 404.
import mammoth from 'mammoth';
import { verifyCvLink } from '@/lib/server/cvLink';
import { presignGet } from '@/lib/server/r2';

export const runtime = 'nodejs';
export const maxDuration = 30;

const NO_CACHE = { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex, nofollow' };
// Viewer pages: no scripts, nothing loaded from elsewhere (docx images are inlined as data: URIs).
const PAGE_CSP = "default-src 'none'; img-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const text = (body, status) => new Response(body, { status, headers: { ...NO_CACHE, 'Content-Type': 'text/plain; charset=utf-8' } });

// Name shown to HR = the stored filename (cv/<month>/<uuid>/<name>).
const fileName = (key) => key.split('/').pop() || 'cv';
const disposition = (kind, name) => `${kind}; filename="${name.replace(/[^\x20-\x7e]|"/g, '_')}"`;

function page(title, body, downloadUrl) {
  return `<!DOCTYPE html><html lang="da"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>${esc(title)}</title><style>
  body{margin:0;background:#f2f4f7;font:15px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:#1d2939}
  header{position:sticky;top:0;display:flex;gap:12px;align-items:center;justify-content:space-between;padding:12px 20px;background:#fff;border-bottom:1px solid #e4e7ec}
  header b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  a.btn{flex:none;padding:8px 14px;border-radius:8px;background:#1d2939;color:#fff;text-decoration:none;font-weight:600}
  main{max-width:820px;margin:24px auto;padding:48px 56px;background:#fff;border-radius:8px;box-shadow:0 1px 3px rgba(16,24,40,.1)}
  main img{max-width:100%;height:auto} table{border-collapse:collapse} td,th{border:1px solid #e4e7ec;padding:4px 8px;vertical-align:top}
  .note{color:#667085;text-align:center}
  h1.title{font-size:2em;margin-top:0}
  @media(max-width:700px){main{margin:0;padding:24px;border-radius:0}}
</style></head><body><header><b>${esc(title)}</b><a class="btn" href="${esc(downloadUrl)}">Download original</a></header>
<main>${body}</main></body></html>`;
}

const html = (body) => new Response(body, {
  status: 200, headers: { ...NO_CACHE, 'Content-Type': 'text/html; charset=utf-8', 'Content-Security-Policy': PAGE_CSP },
});

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  let key = null;
  try { key = verifyCvLink(searchParams.get('k'), searchParams.get('s')); } catch (err) {
    console.error('[api/cv]', err.message);
    return text('Serverfejl.', 500);
  }
  if (!key) return text('Linket er ugyldigt.', 404);

  const name = fileName(key);
  const ext = name.toLowerCase().split('.').pop();
  try {
    const downloadUrl = await presignGet(key, 300, { disposition: disposition('attachment', name) });
    if (searchParams.get('download') === '1') return Response.redirect(downloadUrl, 302);

    if (ext === 'pdf') {
      const url = await presignGet(key, 300, { disposition: disposition('inline', name), type: 'application/pdf' });
      return new Response(null, { status: 302, headers: { ...NO_CACHE, Location: url } });
    }

    if (ext === 'docx') {
      const res = await fetch(await presignGet(key, 60), { signal: AbortSignal.timeout(15000) });
      if (!res.ok) throw new Error(`R2 read failed: HTTP ${res.status}`);
      const buffer = Buffer.from(await res.arrayBuffer());
      const { value } = await mammoth.convertToHtml({ buffer }, {
        styleMap: ["p[style-name='Title'] => h1.title:fresh", "p[style-name='Subtitle'] => h2:fresh"],
      });
      const body = value.trim() || '<p class="note">Dokumentet er tomt eller kunne ikke vises. Brug “Download original”.</p>';
      return html(page(name, body, downloadUrl));
    }

    return html(page(name,
      '<p class="note">Denne filtype (gammelt Word-format) kan ikke vises i browseren.<br>Brug “Download original” ovenfor.</p>',
      downloadUrl));
  } catch (err) {
    console.error('[api/cv]', err.message);
    return text('Serverfejl.', 500);
  }
}
