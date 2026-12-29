# Changelog

All notable project changes are documented here. This file is maintained chronologically; newest entries go first.

## 2026-12-29 — Changes requested in Doop
- Inspection (EN/AR): added Electric lifts (traction), renamed Earth-moving equipment to Earth-moving machinery, twelve inspection fields.
- Redesigned Complaints & Appeals (EN/AR) in the v2 visual language; the form still uses app.js.

## 2026-12-29 — Hide services that are not yet available
- Removed Calibration & Testing and Proficiency Testing from the services list (header and footer menus of the Next.js pages that use the old layout) and from that layout's meta description.
- Their old URLs still redirect to Inspection.

## 2026-12-27 — Contact and Verify redesign
- Redesigned Request a Quotation and Verify a Certificate (EN/AR) in the v2 visual language (no v2 Doop frame exists for these two). Forms still use app.js and the same API fields.
- Removed inputs that were never sent: file attachment (quote), certificate holder and type (verify).
- v2 pages now use full-page links so app.js re-binds the menu and forms on each page.
- Fixed an app.js error on the redesigned Inspection page.

## 2026-12-27 — Doop v2 redesign (branch feat/redesign-v2)
- Redesigned About, Inspection, Product Certification, Management System Certification and Training pages (EN/AR) in `apps/web`.
- Training page: lint and build VERIFIED by CI; visual review pending.
- Redesigned the Industries page (EN/AR) from the Doop v2 frame.
- Still open: Home page matching against the v2 design.

## 2026-12-11 — Project foundation documentation
- Added a repository-specific `CLAUDE.md` with execution principles, domain constraints, quality gates and delivery instructions.
- Added `docs/PROJECT_BLUEPRINT.md` as the initial project scope and acceptance-criteria scaffold.
- No application source code, database records, production configuration or deployment target was changed by this documentation commit.
- Competitor research, complete technical audit and production verification remain separate work items unless supported by later evidence.

## 2026-12-17
- Rebuilt the static site from the approved UTIC designs: multi-page, responsive, self-hosted fonts, services menu, inspection scope search, working email forms. Previous Arabic edition kept under `ar/`.
- Ported the new design into the Next.js app (`apps/web`): route groups `(site)` and `(legacy)`, redirects for old URLs, forms and certificate lookup connected to `/api/bff`. The new Insights pages list the articles from the admin and open them in the new design.
