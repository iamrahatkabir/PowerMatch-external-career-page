# Changelog
Newest first. One line per change: what + files.

## 2026-12-15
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
