import { cookies, headers } from 'next/headers';
import ClientPage from '@/components/ClientPage';
import { resolveSiteId, resolveVariant, VARIANT_COOKIE } from '@/lib/site';

// Resolve which landing page (from ?site= or the hostname) and which A/B variant
// (?v= → cookie → random) on the server, then render the page in the browser.
export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const [h, c] = await Promise.all([headers(), cookies()]);
  const siteId = resolveSiteId(sp?.site, h.get('x-forwarded-host') || h.get('host'));
  const variant = resolveVariant(sp?.v, c.get(VARIANT_COOKIE)?.value);
  return <ClientPage siteId={siteId} variant={variant} />;
}
