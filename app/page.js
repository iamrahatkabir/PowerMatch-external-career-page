import { cookies, headers } from 'next/headers';
import ClientPage from '@/components/ClientPage';
import { resolveSiteId, resolveVariant, VARIANT_COOKIE, SITE_CONFIGS } from '@/lib/site';

// Resolve which landing page (from ?site= or the hostname) and which A/B variant
// (?v= → cookie → random) on the server, then render the page in the browser.
export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const [h, c] = await Promise.all([headers(), cookies()]);
  const siteId = resolveSiteId(sp?.site, h.get('x-forwarded-host') || h.get('host'));
  // When the site's A/B test is off (ab: false in lib/site.js) everyone gets the site's fixed
  // `variant` (sales: 'B'), so the page, analytics events and form submissions all agree.
  const cfg = SITE_CONFIGS[siteId];
  const variant = cfg.ab ? resolveVariant(sp?.v, c.get(VARIANT_COOKIE)?.value) : (cfg.variant || 'A');
  return <ClientPage siteId={siteId} variant={variant} />;
}
