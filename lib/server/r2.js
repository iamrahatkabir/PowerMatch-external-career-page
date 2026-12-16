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
  const res = await client.fetch(objectUrl(endpoint, bucket, key), {
    method: 'PUT',
    body,
    headers: {
      'Content-Type': contentType || 'application/octet-stream',
      // Opens in the browser (PDF) with the applicant's original filename.
      'Content-Disposition': `inline; filename*=UTF-8''${encodeURIComponent(filename || 'cv')}`,
    },
  });
  if (!res.ok) throw new Error(`R2 upload failed: HTTP ${res.status}`);
}

// Short-lived download URL for a private object (default 5 minutes).
export async function presignGet(key, seconds = 300) {
  const { endpoint, bucket, client } = conf();
  const url = new URL(objectUrl(endpoint, bucket, key));
  url.searchParams.set('X-Amz-Expires', String(seconds));
  const signed = await client.sign(new Request(url, { method: 'GET' }), { aws: { signQuery: true } });
  return signed.url;
}
