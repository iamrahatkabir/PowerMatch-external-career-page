# Decisions & open questions

## Decided
- 2026-12-15 — New domain: `external.powermatch.dk`.
- 2026-12-15 — Host on the team's existing Vercel Pro account, deployed from a GitHub repo.
- 2026-12-15 — Applications → Google Sheet (CV storage still open, see Proposed).
- 2026-12-15 — Original source code not found → clone the live site (HTML, scripts, assets),
  then write our own `/api/apply` and `/api/cv`.
- 2026-12-15 — Rebuilt the front end in Next.js 16 (App Router, JavaScript). Faithful port:
  logic kept as a class component, template auto-converted to one JSX file per section.
- 2026-12-15 — Page body renders client-side only (like the original) because ~50 CSS rules
  match browser-serialized inline styles. Server still resolves site + A/B variant (cookie).
- 2026-12-15 — Fonts self-hosted via next/font (no Google Fonts request from visitors: GDPR).
- 2026-12-15 — Meta Pixel + Clarity only in production (not localhost / preview URLs).
- 2026-12-16 — A/B test OFF; everyone sees **version B** (what the user sees on salg.powermatch.dk):
  `sales` has `ab: false, variant: 'B'` in `lib/site.js`. Product + Process sections DELETED
  (B hid them): `components/sections/Product.jsx`, `Process.jsx` + their nav links removed.
  Verified identical to salg.powermatch.dk/?v=B at 1024px and 390px. (Briefly set to A earlier same day.)
  Re-enabling the A/B test would need Product/Process restored from git history (commit fac869c).
- 2026-12-15 — Google Sheet is the definite destination for applications, with a CV link per row.

## Proposed (not yet confirmed)
- CV storage: Google Drive (recommended) vs Cloudflare R2 — awaiting choice.
- Keep `/api/apply` as a thin Vercel function that forwards to a Google Apps Script
  web app (keeps the script URL secret, page code unchanged, room for spam check).
- Lower CV limit to ~3 MB (or upload directly) to stay under Vercel's body limit.

## Possible later cleanups
- Replace `[style*=...]` CSS selectors with classes → then enable server rendering (faster first paint, SEO).
- Port the Swedish version (`index-se.html`) if needed.

## Open questions
- ~~Where do current CVs live?~~ Answered: Supabase Storage (see CONTEXT.md).
- Who owns the Supabase project? Keep using it, or move CVs to Drive / Vercel Blob?
- How do rows get from Supabase into the Excel sheet?
- Which Google account owns the Sheet + Drive folder? (prefer a shared company account)
- Who manages DNS for powermatch.dk? Is the domain already in the Vercel team?
- Keep salg.powermatch.dk running in parallel? Migrate old submissions?
- CV retention period (GDPR) and who gets Drive access.

## Backend (2026-12-16, chosen by user)
- Backend code runs on **Vercel** (Next route handlers); only CV files live in **Cloudflare R2** (private bucket).
- Sheet rows via **Google Apps Script** web app, protected by a shared secret (`APPS_SCRIPT_SECRET`).
- CV link in the sheet = **secret signed link** (`/api/cv?k&s`, HMAC with `CV_LINK_SECRET`, no expiry;
  each click → 5-min R2 URL). Anyone with a link can open that CV — same level as old Supabase setup.
- Form posts **multipart** (raw file) so 4 MB CVs fit Vercel's 4.5 MB body limit. CV: pdf/doc/docx, max 4 MB.
- R2 bucket `career-page-external-powermatch-cvs`, **EU jurisdiction** → `R2_ENDPOINT` must be the
  `.eu.r2.cloudflarestorage.com` address (default address gives 403). Keys verified 2026-12-16.
- Sheet layout copies the old salg sheet: tab `Ansøgninger`, headers Status | Tidspunkt (ISO) | Navn |
  Email | Telefon | Alder | Erfaring salg (år) | CV (Supabase path) [plain URL] | LinkedIn | Erfaring
  byggeri (år) [unused] | Kilde [page path]. Script maps by header NAME → HR may reorder/add columns;
  Status + extra columns are HR-only. Renaming a mapped header breaks writes ("missing columns").
- Setup steps for accounts/env vars: `docs/BACKEND-SETUP.md`. Live + verified 2026-12-16. Open: GDPR retention period for CVs; set `SITE_URL` once external.powermatch.dk is live.
- 2026-12-16 — CV links must OPEN in the browser, not download (user). PDF: R2 URL with
  response-content-disposition=inline. DOCX: converted to HTML in `/api/cv` (mammoth, no third-party
  viewer → CV never leaves our server). Old .doc can't be shown → page with download button.
