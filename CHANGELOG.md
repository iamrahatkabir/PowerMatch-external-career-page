# Changelog
Newest first. One line per change: what + files.

## 2026-12-16
- Send buttons show a spinning loader while sending (was "Sender..."); "Sender din ansøgning..." line removed. `Hero.jsx`, `CtaBottom.jsx`,
  `LandingPage.jsx`, `app/globals.css` (.pm-btn-spinner).
- Form fully clears after a successful send: CV file name, ✓/error marks, and the "no CV" mode
  (old site left these). `components/LandingPage.jsx` (pmClearForm).
- Success pop-up with animated check mark after a sent application (mentions CV if one was attached).
  `components/sections/SuccessModal.jsx` (new), `Template.jsx`, `LandingPage.jsx`, `app/globals.css` (.pm-success*).
- CV links open in the browser: PDF forced inline; .docx rendered to HTML on our server (mammoth) with
  "Download original"; .doc → download page; `&download=1` forces download. `app/api/cv/route.js`, `lib/server/r2.js`, dep `mammoth`.
- Live test on Vercel OK (user): row in sheet + CV link opens. Backend DONE.
- Backend deployed on Vercel (team project, env vars set by user). Live checks OK: /api/apply validates, /api/cv rejects fake links.
- Fix R2 upload "411 Length Required": sign with aws4fetch, send raw bytes + Content-Length. `lib/server/r2.js`.
  New 7-tab sheet + Apps Script live; test application OK.
- Sheet template = old salg workbook (7 tabs, cyan headers, dropdowns), no data:
  `backend/sheet-template/` (build_template.py + .xlsx). Apps Script routes by site → tab, CV as HYPERLINK.
- Sheet layout = old salg sheet (tab `Ansøgninger`, 11 headers); Apps Script writes by header name,
  leaves HR columns alone. `backend/apps-script/Code.gs`, `docs/BACKEND-SETUP.md`. R2 + Apps Script verified live.
- Backend: `/api/apply` (CV → Cloudflare R2, row → Google Sheet via Apps Script) + `/api/cv` (signed
  CV link → 5-min R2 URL). Form now posts multipart. `app/api/*`, `lib/server/*`, `backend/apps-script/Code.gs`,
  `components/LandingPage.jsx`, `.env.example`, `docs/BACKEND-SETUP.md`, dep `aws4fetch`. Tested locally with stand-ins.
- Always version B (as on salg); deleted Product + Process sections and nav links. `lib/site.js`,
  `app/page.js`, `components/LandingPage.jsx`, `Template.jsx`, `sections/Nav.jsx`. Verified = salg (?v=B).
- New Vercel URL (team): external-career-page-power-match.vercel.app; rule: no commits/pushes by Claude. `CLAUDE.md`.
- A/B test off → always version A (`lib/site.js` ab:false, `app/page.js`). Fixes "different design" on Vercel vs localhost.
- Project moved to the team Vercel Pro account (by user); old personal project still linked. `CLAUDE.md`.

## 2026-12-15
- Pushed to GitHub (user) → Vercel production deploy verified working. Deploy info in `CLAUDE.md`.
- Rebuilt front end in Next.js 16: `app/` (layout, page, globals.css), `components/`
  (LandingPage logic + 17 section files), `lib/site.js`, `lib/content.js`, assets → `public/`.
  Original moved to `legacy/site/`. Converter: `scripts/convert-template.mjs`.
  Verified element-for-element against the original (mobile + desktop, variants A/B, remote sites).
- Tracking scripts limited to production; `vercel.json` → Next.js; added `.vercelignore`.
- Front end prepared for launch: share-preview URLs → external.powermatch.dk, removed 4 broken
  Onest font rules (`site/index.html`); added `vercel.json`, `.gitignore`. Verified in browser.
- Downloaded live site into `site/`: index.html, 3 scripts, 7 videos, images, svgs, font,
  favicon, og-image (50 files, 28 MB). One font is 404 on live too. Docs updated.
- Added `.claude/launch.json` local preview; verified clone renders and all 7 videos play.
- Listed all video/image/font/script URLs + sizes for the clone; decided to clone (no source).
  `docs/CONTEXT.md`, `docs/DECISIONS.md`.
- Found CV storage: Supabase Storage via `/api/cv` redirect (headers only, no CV downloaded);
  recorded in `docs/CONTEXT.md`, `docs/DECISIONS.md`.
- Set up project docs: `CLAUDE.md`, `docs/CONTEXT.md`, `docs/DECISIONS.md`, `CHANGELOG.md`,
  `.claude/settings.json` (blocks reading heavy files).
- Inspected live site salg.powermatch.dk; findings recorded in `docs/CONTEXT.md`.
