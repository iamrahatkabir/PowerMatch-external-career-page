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

## Project layout
- `CLAUDE.md` — this file
- `CHANGELOG.md` — work log
- `docs/CONTEXT.md` — live-site facts
- `docs/DECISIONS.md` — decisions, open questions
- `site/` — cloned live site, served as-is (same paths as salg.powermatch.dk)
  - `site/index.html` — ~188 KB single file (HTML + CSS + inline React component).
    NEVER read it whole: grep for the part you need, then read that line range.
  - `site/landing/shared-content.js` — shared data (video list + labels)
  - `site/landing/assets/` — videos, images, svgs, fonts (never read)

## Conventions
- Site copy is Danish; keep Danish text unchanged unless asked.
- CVs are personal data (GDPR): never commit real applicant data, test files only.
- Secrets (Apps Script URL, tokens) go in Vercel env vars, never in the repo.
