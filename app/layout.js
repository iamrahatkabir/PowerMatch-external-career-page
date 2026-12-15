import { Inter, Onest } from 'next/font/google';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

// Self-hosted by next/font at build time (no request to Google from visitors' browsers).
// The page's styles use var(--font-inter) / var(--font-onest).
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-inter', display: 'swap' });
const onest = Onest({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-onest', display: 'swap' });

const SITE_URL = 'https://external.powermatch.dk';
const DESCRIPTION = 'Sælg et produkt folk faktisk vil have. Bliv en del af PowerMatchs salgsteam i København — solid grundløn og provision uden loft.';
const META_PIXEL_ID = '914543653654909';
const CLARITY_ID = 'yekx9uzkm8';
// Meta Pixel + Clarity only on the production deployment, so local dev and Vercel
// preview URLs don't pollute ad/heatmap data. (Vercel Analytics ignores dev by itself.)
const TRACK = process.env.VERCEL_ENV === 'production';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'PowerMatch — Bliv sælger i København',
  description: DESCRIPTION,
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'PowerMatch',
    title: 'Bliv sælger hos PowerMatch',
    description: DESCRIPTION,
    locale: 'da_DK',
    images: [{ url: '/og-image.png', width: 1200, height: 630, type: 'image/png', alt: 'PowerMatch — Sælg et produkt folk faktisk vil have' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bliv sælger hos PowerMatch',
    description: 'Sælg et produkt folk faktisk vil have — provision uden loft, København.',
    images: ['/og-image.png'],
  },
};

export const viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="da" className={`${inter.variable} ${onest.variable}`}>
      <body>
        {children}

        {TRACK && <>
        {/* Meta Pixel */}
        <Script id="meta-pixel" strategy="afterInteractive">{`
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
        </Script>
        <noscript>
          <img height="1" width="1" style={{ display: 'none' }} alt="" src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`} />
        </noscript>

        {/* Microsoft Clarity (heatmaps + session recordings) */}
        <Script id="ms-clarity" strategy="afterInteractive">{`
(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
        </Script>
        </>}

        {/* Vercel Web Analytics (page views + custom events via track()) */}
        <Analytics />
      </body>
    </html>
  );
}
