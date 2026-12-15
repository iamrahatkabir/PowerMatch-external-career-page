'use client';
// The page body renders in the browser only (like the original site). Reason: app/globals.css
// has ~50 responsive rules that match inline-style TEXT, e.g. [style*="grid-template-columns: 1fr 1fr"]
// or [style*="rgb(242, 244, 247)"]. Those only match the browser's serialization of styles set by
// client-side React; server-rendered HTML writes "prop:value" / "#F2F4F7" and would break mobile.
// To enable server rendering later, first replace those selectors with classes.
import dynamic from 'next/dynamic';

const LandingPage = dynamic(() => import('./LandingPage'), { ssr: false });

export default function ClientPage(props) {
  return <LandingPage {...props} />;
}
