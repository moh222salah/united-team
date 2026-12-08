# United Team — UTIC

Bilingual (AR/EN, RTL/LTR), light/dark corporate site + admin dashboard for **United Team for Inspection and Certification**.

| Layer | Stack |
|---|---|
| Web | Next.js (App Router, TS, Tailwind v4), `proxy.ts` locale routing, BFF with HttpOnly cookie |
| API | Laravel 13 REST + Sanctum tokens, PostgreSQL |
| Infra | Docker Compose, GitHub Actions CI |

## Design
"Obsidian Emerald" (teal / emerald / gold, Fraunces + Instrument Sans + Noto Kufi Arabic, light/dark, AR/EN). Applied to both the static `index.html` (no build step, edit `assets/js/config.js` for contact settings) and the Next.js app in `apps/web`.

## Static version
`index.html` + `assets/` at the repo root is a self-contained static edition of the site (AR/EN, day/night, all sections, no build). Open `index.html` through any static server. Contact details, social links and form/verification endpoints are set in `assets/js/config.js`.
