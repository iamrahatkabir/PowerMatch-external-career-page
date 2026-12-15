# Decisions & open questions

## Decided
- 2026-12-15 — New domain: `external.powermatch.dk`.
- 2026-12-15 — Host on the team's existing Vercel Pro account, deployed from a GitHub repo.
- 2026-12-15 — Applications → Google Sheet; CVs → Google Drive folder (link in sheet row).

- 2026-12-15 — Original source code not found → clone the live site (HTML, scripts, assets),
  then write our own `/api/apply` and `/api/cv`.
- 2026-12-15 — Google Sheet is the definite destination for applications, with a CV link per row.

## Proposed (not yet confirmed)
- CV storage: Google Drive (recommended) vs Cloudflare R2 — awaiting choice.
- Keep `/api/apply` as a thin Vercel function that forwards to a Google Apps Script
  web app (keeps the script URL secret, page code unchanged, room for spam check).
- Lower CV limit to ~3 MB (or upload directly) to stay under Vercel's body limit.

## Open questions
- ~~Where do current CVs live?~~ Answered: Supabase Storage (see CONTEXT.md).
- Who owns the Supabase project? Keep using it, or move CVs to Drive / Vercel Blob?
- How do rows get from Supabase into the Excel sheet?
- Which Google account owns the Sheet + Drive folder? (prefer a shared company account)
- Who manages DNS for powermatch.dk? Is the domain already in the Vercel team?
- Keep salg.powermatch.dk running in parallel? Migrate old submissions?
- CV retention period (GDPR) and who gets Drive access.
