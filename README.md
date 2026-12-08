# United Team — UTIC

Bilingual (AR/EN, RTL/LTR), light/dark corporate site + admin dashboard for **United Team for Inspection and Certification**.

| Layer | Stack |
|---|---|
| Web | Next.js (App Router, TS, Tailwind v4), `proxy.ts` locale routing, BFF with HttpOnly cookie |
| API | Laravel 13 REST + Sanctum tokens, PostgreSQL |
| Infra | Docker Compose, GitHub Actions CI |

## Design
"Obsidian Emerald" (teal / emerald / gold, Fraunces + Instrument Sans + Noto Kufi Arabic, light/dark, AR/EN). Applied to both the static `index.html` (no build step, edit `assets/js/config.js` for contact settings) and the Next.js app in `apps/web`.

## Run
```bash
cp .env.example .env
docker compose up --build
# web  → http://localhost:3000   api → http://localhost:8000/api/v1
# admin → http://localhost:3000/ar/admin  (ADMIN_EMAIL / ADMIN_PASSWORD from .env)
```
Local dev without Docker: `cd apps/api && composer install && php artisan migrate --seed && php artisan serve`, then `cd apps/web && npm install && npm run dev`.

## Pages
Home · About (+6 sub-pages) · Services (6 lines, 25 sub-services) · Industries (5) · Accreditations · Insights · Contact · Request Quotation · Partner · Careers · Certificate Verification · Admin dashboard.

## API (`/api/v1`)
Public: `GET certificates/verify/{no}`, `GET articles[/{slug}]`, `POST forms/{quotation|contact|partner|career}` (honeypot + throttling).
Admin (Bearer): `auth/login|me|logout`, `admin/stats`, `admin/submissions`, `admin/certificates`, `admin/articles`.

## Before go-live (
- Confirm phone/email/address in `apps/web/src/lib/site.ts` (or `NEXT_PUBLIC_PHONE` / `NEXT_PUBLIC_EMAIL`).
- Confirm SASO INSP 0131 classifications against the official directory before launch.
- Replace DEMO certificates in `DatabaseSeeder.php` with real data from the dashboard.
- Run `npm install` once and commit `package-lock.json`; run `composer install` and commit `composer.lock`.

## Static version
`index.html` + `assets/` at the repo root is a self-contained static edition of the site (AR/EN, day/night, all sections, no build). Open `index.html` through any static server. Contact details, social links and form/verification endpoints are set in `assets/js/config.js`.
