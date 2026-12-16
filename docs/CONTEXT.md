# Live site facts — salg.powermatch.dk
(Original site. The Next.js port reproduces it; see CLAUDE.md for the new layout.)
Inspected 2026-12-15. Update this file instead of re-inspecting.

## Stack & hosting
- Hosted on Vercel (`/_vercel/insights/script.js` present).
- Single page, React 18.3.1 from unpkg (UMD), one inline `class Component extends DCLogic`.
- Own scripts: `/landing/shared-content.js` (defines `window.PM_SHARED`, e.g. reels),
  `/support.js`, `/landing/image-slot.js`. Fonts: Google Fonts Inter + Onest.
- Page HTML ~188 KB. 5 resources return 404 on load (not yet identified).

## Sections (ids)
hero, remote-intro, stats, about, product, process, salary, videos, team, reviews,
loenseddel, benefits, location, cta-bottom

## Media
- 7 videos served from the site: `landing/assets/reel1.mp4` … `reel7.mp4`
  (labels in `PM_SHARED.reels`, Danish + Swedish `labelSv`).
- TikTok embed (`tiktok.com/embed.js`), Google Maps iframe (Copenhagen office).
- Trustpilot link: dk.trustpilot.com/review/powermatch.dk (rating 4.7).

## Assets to mirror (all under `/landing/assets/` unless noted)
- Videos (16.3 MB total): reel1 1.8, reel2 1.4, reel3 2.4, reel4 2.4, reel5 3.4, reel6 2.8, reel7 2.1 MB.
- Images: 4706ce10.png 4d098e46.jpg 5514203e.jpg 69bd9b4c.png 7bfd4bba.jpg 92b679ea.png
  ba18088e.png be2d1314.jpg c05e6c16.jpg c1d67b48.jpg ca54e28e.jpg daf76ab1.jpg
  payslip-1..3.jpg, 12× team-*.jpg (names in page HTML).
- SVG: logo, highlight, platform-1/-profile/-todo/-wrapup, process-1..3. Root `/favicon.svg`.
- Fonts: 6820fab1.woff2, 7a775689.woff2. Scripts: `/landing/shared-content.js`,
  `/landing/image-slot.js`, `/support.js`.
- Downloaded 2026-12-15 into `site/` (50 files, 28 MB). Also `/og-image.png` (share image).
- FIXED: 4 Onest @font-face rules pointed to missing `6820fab1.woff2` (broken on live too);
  removed. Onest now comes only from Google Fonts. Inter still self-hosted (7a775689.woff2).
- FIXED: og:url / og:image / twitter:image now point to external.powermatch.dk.
- KNOWN, left as is: template placeholders (`{{ reel.src }}` …) inside `<x-dc>` can trigger
  404 requests before render. The runtime (`support.js` `parseDcDocument`) reads
  `x-dc.innerHTML`, so changing the template wrapper is risky. Harmless.

## How the page renders
- `site/index.html` = a "Design Component": template in `<x-dc>…</x-dc>` (lines ~56–780),
  logic in `<script type="text/x-dc" data-dc-script>` (`class Component extends DCLogic`).
- `site/support.js` is the runtime: hides `<x-dc>`, loads React 18 UMD from unpkg (with SRI),
  renders template with `{{ }}` bindings, `<sc-if>` etc.

## Variants (one codebase, 3 sites)
- `siteId()`: `?site=` query param wins; else first hostname label:
  `remotejob`/`remotesalg` → `remote-sales`, `remotehr`/`hr` → `remote-screening`, else `sales`.
- `external.powermatch.dk` therefore → `sales` by default.
- Also an A/B `variantId()` per visitor, stored in localStorage `pm_variant` (A/B), sent with
  the application. Variants differ in hero headline + nav items (A: "Sælg et produkt folk
  faktisk vil have"; B: "Bliv en del af et salgshold, der vinder").

## Local preview
- `.claude/launch.json`: `next` (`npm run dev`, port 3000) and `legacy` (original clone on 4321,
  `legacy/site`) for side-by-side comparison.
- Verified 2026-12-15: Next.js port matches original element-for-element (position, size,
  colour, font) at 588px (variant A) and 1280px (variant B); only diff 1px text width from
  self-hosted font. Form validation, LinkedIn toggle, salary slider, payload, remote variants OK.
- Known quirk (also on live site): highlight under hero B "der vinder" is offset on mobile.
- Swedish version exists on the old site (`index-se.html`, `*Sv` fields in content) — not ported.

## Application form
- Fields: fullName, email, phone, age (16–99), salesExperience (0–50 years),
  resume (file) OR linkedin (checkbox "no CV" → LinkedIn URL, normalised to https).
- Client validation in `pmRules()`, Danish error messages.
- CV max 4 MB, read as base64 in the browser.
- Submit: `POST /api/apply`, JSON:
  `{fullName,email,phone,age,salesExperience,linkedin,source,variant,site,resumeName,resumeType,resumeBase64}`
- `GET /api/apply` → 405. Server code is NOT visible publicly.
- Risk: a 4 MB file is ~5.3 MB as base64, above Vercel's ~4.5 MB function body limit.

## Where CVs/rows go today (confirmed 2026-12-15)
- CVs are in **Supabase Storage**, bucket `resumes` (private), project ref `bbyneqazosbadzwwgdnd`.
  Object name: `<timestamp>-<random>-<original filename>`.
- `GET /api/cv?id=<uuid>` (Vercel function, region iad1) → 302 to a Supabase signed URL
  valid 120 s. The `id` is a UUID, probably a row id in a Supabase table.
- Verified: signed URL returns 200 `application/pdf` with `sb-project-ref` header
  (Supabase gateway). `server: cloudflare` is only Supabase's CDN, not Cloudflare R2.
- No login on `/api/cv`: anyone with the link gets the CV (UUID is the only protection).
- Rows likely live in a Supabase Postgres table; how they reach the Excel sheet is unknown.
- Supabase project region unknown (check in Supabase dashboard; want EU for GDPR).

## Tracking
- Meta Pixel 914543653654909, Microsoft Clarity `yekx9uzkm8`, Vercel Analytics.
- Next.js port: Pixel + Clarity load only when `VERCEL_ENV === "production"`.
- Vercel custom events (via `track()`): variant_assigned, form_start, form_view,
  application_submit, application_error, exit_intent_shown — all tagged variant + site.
- On submit fires `fbq` events with site as content_category.

## Old applications workbook (salg-powermatch-dk, Google Sheets) — analysed 2026-12-16
Every tab: cyan #00FFFF header, bold Arial, row 1 frozen, CV column = `=HYPERLINK("…/api/cv?id=…")`.
- Auto inboxes (written by the sites): `Ansøgninger` (salg.powermatch.dk, sales), `Remote Salg`
  (remotejob…, remote-sales), `Remote Screening` (remotehr…, remote-screening), `Sverige`
  (sales.powermatch.se, sales-se; + 1–10 interview scores Communication/Experience/Relevant/Personality).
- HR shortlists (manual copy): `KBH Salg`, `Remote Salg(2)`, `Remote Screening(2)` — Status dropdown
  Samtale 1 / Sendt til KC Platform / Afvist + note columns.
- Status dropdowns: Ansøgninger = Samtale 1/AFVIST/Duplikat/Remote kandidat; remote inboxes = Samtale 1/Afvis;
  Sverige = Afventer/Samtale/Afvist/Save. ~620 rows in Ansøgninger; older rows have shifted columns.
