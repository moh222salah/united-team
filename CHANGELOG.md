# Changelog

All notable project changes are documented here. This file is maintained chronologically; newest entries go first.

## 2026-12-27 — Home page accessibility and mobile fixes
- Video dialog closes with Escape, keeps focus inside and returns it to the play button.
- Menu button, logo and home text links are at least 44px tall; the Arabic menu button has an Arabic label.
- Home facts show two per row on phones.

## 2026-12-11 — Project foundation documentation
- Added a repository-specific `CLAUDE.md` with execution principles, domain constraints, quality gates and delivery instructions.
- Added `docs/PROJECT_BLUEPRINT.md` as the initial project scope and acceptance-criteria scaffold.
- No application source code, database records, production configuration or deployment target was changed by this documentation commit.
- Competitor research, complete technical audit and production verification remain separate work items unless supported by later evidence.

## 2026-12-17
- Rebuilt the static site from the approved UTIC designs: multi-page, responsive, self-hosted fonts, services menu, inspection scope search, working email forms. Previous Arabic edition kept under `ar/`.
- Ported the new design into the Next.js app (`apps/web`): route groups `(site)` and `(legacy)`, redirects for old URLs, forms and certificate lookup connected to `/api/bff`. The new Insights pages list the articles from the admin and open them in the new design.
