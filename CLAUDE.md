# PowerMatch External Career Page

Moving the sales recruiting page from `salg.powermatch.dk` to `external.powermatch.dk`,
with applications + CVs going to Google Sheets / Google Drive.
Hosting: the team's Vercel Pro account, deployed from GitHub.

## Read this first (token rules)
- This file is loaded every session — keep it short. Details live in `docs/`.
- Do NOT re-inspect the live site or re-read code to rediscover facts. Check these first:
  - `docs/CONTEXT.md` — how the live site works (form, videos, API, tracking, variants)
  - `docs/DECISIONS.md` — decisions made + open questions
  - `CHANGELOG.md` — what has been done, newest first
- Read only what the task needs: grep / read line ranges instead of whole files.
- Never read binary or bulky files (videos, images, minified/vendor JS, mirrored raw HTML).
- Prefer small edits over rewriting whole files.

## After every change (same turn)
1. Add one line to `CHANGELOG.md` under today's date (what + which files).
2. New fact learned → `docs/CONTEXT.md`. New decision / answered question → `docs/DECISIONS.md`.
3. Keep entries terse. No duplicated info across files.

## Deploy
- GitHub: `iamrahatkabir/PowerMatch-external-career-page` (HTTPS, creds in macOS keychain; no `gh` CLI).
- **Do NOT commit or push.** The user manages git/GitHub themselves (since 2026-12-16).
  Leave changes uncommitted unless the user explicitly asks.
- Vercel: team Vercel Pro account. URL: https://external-career-page-power-match.vercel.app
  Production branch `main` → every push to main deploys.
- Old personal project `power-match-external-career-page` (scope `ifty17s-projects`) still exists
  and is still linked to the repo → pushes deploy there too until it's deleted/disconnected.
- Vercel CLI here is logged in as the personal account (not a team member): it can't see the team
  project. Check team deploys in the Vercel dashboard.

## Stack
Next.js 16 (App Router, JavaScript, no TypeScript), React 19, `@vercel/analytics`. Run: `npm run dev`.
Page body renders client-side only (see `components/ClientPage.jsx` for why).

## Project layout
- `app/layout.js` — fonts (next/font: --font-inter, --font-onest), metadata/OG, Meta Pixel +
  Clarity (production only), Vercel Analytics
- `app/page.js` — server: resolves site (?site= / hostname) + variant (A/B test OFF → always B)
- `app/globals.css` — all page CSS + generated hover/focus classes (`.scpN`)
- `components/LandingPage.jsx` — ALL logic (class component, `renderVals()` builds `v`)
- `components/Template.jsx` — composes the sections; `components/sections/*.jsx` — one file
  per section (Nav, Hero, Stats, About, Salary, Videos, Team, Reviews, Loenseddel, Benefits,
  Location, CtaBottom, Fab, Footer, RemoteIntro). Product/Process were deleted (version B only). Edit text/layout here.
- `lib/site.js` — 3 site configs (salary numbers, copy) + site/variant resolvers
- `lib/content.js` — team faces, video reels, reviews
- `public/landing/assets/` — videos, images, svgs (never read)
- `scripts/convert-template.mjs` — one-off converter; re-running OVERWRITES sections/,
  Template.jsx, globals.css. Don't run after hand edits.
- `legacy/site/` — original cloned site, reference only (not deployed). `index.html` is
  ~188 KB: never read it whole.
- `vercel.json` — security + cache headers. `.vercelignore` excludes legacy/docs/scripts.
- Backend: `app/api/apply` (CV → R2, row → Sheet), `app/api/cv` (signed CV link); helpers in
  `lib/server/`; Apps Script in `backend/apps-script/Code.gs`;
  empty sheet template in `backend/sheet-template/`. Setup: `docs/BACKEND-SETUP.md`.

## Gotchas
- CSS has ~50 `[style*="..."]` selectors matching browser-serialized inline styles. Changing
  an inline style value in a section can silently break a mobile rule — grep globals.css first.
- Text bindings are wrapped in `<span className="sc-interp">` on purpose (matches old DOM).

## Conventions
- Site copy is Danish; keep Danish text unchanged unless asked.
- CVs are personal data (GDPR): never commit real applicant data, test files only.
- Secrets (Apps Script URL, tokens) go in Vercel env vars, never in the repo.
