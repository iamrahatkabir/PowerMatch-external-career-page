// Site + A/B variant resolution, shared by the server page (app/page.js) and the
// client component (components/LandingPage.jsx). Ported 1:1 from the original page.

// ---- The 3 landing pages served by one codebase ----
const remoteCulture = [
  { title: '3 møder om dagen', body: 'Fast rytme med daglige møder, sparring og feedback. Du sidder hjemme — men du er aldrig alene.' },
  { title: 'Masser af sjov', body: 'Høj energi og godt humør. Et hold der hepper på hinanden hele dagen, også online.' },
  { title: 'Konkurrencer', body: 'Løbende konkurrencer med præmier — det bedste fra et salgsgulv, bare remote.' },
  { title: 'Vi gør dig bedre', body: 'Vi investerer tid og energi i din udvikling, så du bliver skarpere hver eneste dag.' }
];
const career = 'PowerMatch vokser hurtigt. På bare tre år har vi omsat for over 150 mio. kr., og i dag er vi mere end 50 ansatte. Er du dygtig, tager dit arbejde seriøst og vil hele tiden blive bedre, er der masser af muligheder for at vokse med os.';

export const SITE_CONFIGS = {
  'sales': {
    base: 25000, per: 4000, tiers: { min: 10, avg: 15, top: 25 }, sliderMax: 30,
    unitScale: 'salg', commissionLabel: 'Provision', commissionUnit: 'salg',
    salaryEyebrow: 'Salg pr. måned', salarySub: 'Solid grundløn plus provision uden loft. Jo mere du sælger, jo mere tjener du.',
    tierTop: 'Top-sælger', ab: false, variant: 'B' /* A/B test OFF since 2026-12-16: always version B (as on salg.powermatch.dk). Set ab: true to restart the test. */, showPayslips: true, remote: false, submitBtn: 'Send ansøgning',
    ctaBullets: ['Solid grundløn + provision uden loft', 'Uformelt kontor midt i København', 'Et produkt folk faktisk vil have']
  },
  'remote-sales': {
    base: 15000, per: 1000, tiers: { min: 10, avg: 15, top: 35 }, sliderMax: 40,
    unitScale: 'salg', commissionLabel: 'Provision', commissionUnit: 'salg',
    salaryEyebrow: 'Salg pr. måned', salarySub: 'Tryg grundløn plus provision uden loft. Jo mere du sælger, jo mere tjener du.',
    tierTop: 'Top-sælger', ab: false, showPayslips: false, remote: true, submitBtn: 'Søg jobbet',
    heroA: 'Gode leads, høj provision, ', heroB: 'fed remote kultur',
    heroSub: 'Remote B2B-salg for PowerMatch. Du ringer til gode, kvalificerede leads, tjener 1.000 kr. for hvert salg uden loft oven på en tryg grundløn — som en del af et målrettet remote-hold med kollegaer, der vinder sammen.',
    remoteHeading: 'Sådan er remote-jobbet',
    culture: remoteCulture,
    task: ['Du får gode, kvalificerede leads — ikke telefonbogen.', 'Gennemsnitlig hit rate på 15–20 %.', 'Du sælger PowerMatchs rekrutteringssoftware til byggefirmaer.'],
    career,
    ctaBullets: ['Solid grundløn + provision uden loft', 'Fed remote kultur med gode kollegaer', 'Et produkt folk faktisk vil have']
  },
  'remote-screening': {
    base: 17500, per: 450, tiers: { min: 10, avg: 15, top: 30 }, sliderMax: 35,
    unitScale: 'bonusser', commissionLabel: 'Bonus', commissionUnit: 'bonusser',
    salaryEyebrow: 'Bonus pr. måned', salarySub: 'God grundløn plus bonus uden loft. Jo flere gode match, jo mere tjener du.',
    tierTop: 'Top', ab: false, showPayslips: false, remote: true, submitBtn: 'Søg jobbet her',
    heroA: 'Gode leads, god bonus, ', heroB: 'fed remote kultur',
    heroSub: 'Remote screening for PowerMatch. Du ringer til kvalificerede håndværkere, der gerne vil snakke med dig — oven på en god grundløn og 450 kr. i bonus for hvert godkendt match, som en del af en fed remote kultur med daglige møder og kollegaer, der vil blive bedre hver dag.',
    remoteHeading: 'Sådan er remote-jobbet',
    culture: remoteCulture,
    task: ['Du får gode, kvalificerede leads — håndværkere der gerne vil snakke med dig.', 'Du screener og kvalificerer over telefonen og booker de rette match videre.', 'God bonus for hvert godkendt match — oven på grundlønnen.'],
    career,
    ctaBullets: ['God grundløn + bonus for hvert match', 'Fed remote kultur med gode kollegaer', 'Gode leads — kvalificerede håndværkere der vil snakke']
  }
};

const has = (k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(SITE_CONFIGS, k);

// ?site=<key> wins (preview / QA); else the first label of the hostname:
// remotejob./remotesalg. → remote-sales, remotehr./hr. → remote-screening,
// anything else (external., salg., localhost) → sales.
export function resolveSiteId(siteParam, host) {
  const q = siteParam ? String(siteParam).toLowerCase() : null;
  if (has(q)) return q;
  const label = String(host || '').toLowerCase().split('.')[0];
  if (label === 'remotejob' || label === 'remotesalg') return 'remote-sales';
  if (label === 'remotehr' || label === 'hr') return 'remote-screening';
  return 'sales';
}

// A/B variant: ?v=A|B wins (QA), else the stored cookie, else a fresh 50/50 pick.
// A = control, B = culture-led. Variant C was retired 2026-09-15; C is reassigned.
export const VARIANT_COOKIE = 'pm_variant';
export function resolveVariant(vParam, stored) {
  const q = vParam ? String(vParam).toUpperCase() : null;
  if (q === 'A' || q === 'B') return q;
  if (stored === 'A' || stored === 'B') return stored;
  return Math.random() < 0.5 ? 'A' : 'B';
}
