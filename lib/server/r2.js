// Cloudflare R2 (S3-compatible) access for CV files. Server-only.
// Env: R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET
// (optional R2_ENDPOINT, e.g. for an EU-jurisdiction bucket: https://<id>.eu.r2.cloudflarestorage.com)
import { AwsClient } from 'aws4fetch';

function conf() {
  const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET, R2_ENDPOINT } = process.env;
  if (!R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY || !R2_BUCKET || !(R2_ENDPOINT || R2_ACCOUNT_ID)) {
    throw new Error('R2 is not configured (missing R2_* env vars)');
  }
  return {
    endpoint: (R2_ENDPOINT || `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`).replace(/\/+$/, ''),
    bucket: R2_BUCKET,
    client: new AwsClient({ accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY, service: 's3', region: 'auto' }),
  };
}

const objectUrl = (endpoint, bucket, key) =>
  `${endpoint}/${bucket}/${key.split('/').map(encodeURIComponent).join('/')}`;

// Upload one file. `body` is an ArrayBuffer / Uint8Array.
export async function putObject(key, body, contentType, filename) {
  const { endpoint, bucket, client } = conf();
  const bytes = body instanceof Uint8Array ? body : new Uint8Array(body);
  const headers = {
    'Content-Type': contentType || 'application/octet-stream',
    // Opens in the browser (PDF) with the applicant's original filename.
    'Content-Disposition': `inline; filename*=UTF-8''${encodeURIComponent(filename || 'cv')}`,
  };
  // Sign only, then send the raw bytes ourselves: passing the body through a signed Request can turn
  // it into a stream sent without Content-Length, which R2 rejects with 411 Length Required.
  const signed = await client.sign(objectUrl(endpoint, bucket, key), { method: 'PUT', headers });
  const res = await fetch(signed.url, {
    method: 'PUT',
    headers: { ...Object.fromEntries(signed.headers), 'Content-Length': String(bytes.byteLength) },
    body: bytes,
  });
  if (!res.ok) throw new Error(`R2 upload failed: HTTP ${res.status}`);
}

// Short-lived download URL for a private object (default 5 minutes).
// `override` sets the headers R2 answers with, e.g. { disposition: 'inline', type: 'application/pdf' }.
export async function presignGet(key, seconds = 300, override = {}) {
  const { endpoint, bucket, client } = conf();
  const url = new URL(objectUrl(endpoint, bucket, key));
  url.searchParams.set('X-Amz-Expires', String(seconds));
  if (override.disposition) url.searchParams.set('response-content-disposition', override.disposition);
  if (override.type) url.searchParams.set('response-content-type', override.type);
  const signed = await client.sign(new Request(url, { method: 'GET' }), { aws: { signQuery: true } });
  return signed.url;
}
