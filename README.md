## Public site on Vercel (apps/web)

`python3 tools/build.py` also writes `apps/web/src/generated/pages.ts` and `apps/web/public/site/`. The Next.js route group `(site)` serves those pages for `/ar` and `/en` (one catch-all page); `(legacy)` keeps the admin, careers, partner and article pages. Forms and certificate lookup use `/api/bff`. Re-run the build script after editing `design/` and commit the generated files.

## Static site (GitHub Pages)

The pages in the repository root are generated from the approved Doop designs in `design/`. Do not edit them by hand: edit `design/`, `tools/build.py` or `tools/extra.css`, then run `python3 tools/build.py` (needs `beautifulsoup4` and Node). Settings live in `assets/js/config.js`. `ar/` is generated from the English pages with `tools/ar.txt`.

| Feature | Status |
| --- | --- |
| English pages in the new identity | IMPLEMENTED |
| Quotation and complaint forms | IMPLEMENTED, opens the visitor's email app until `formEndpoint` is set |
| Online certificate lookup | BLOCKED, needs `verifyEndpoint` |
| Arabic pages | IMPLEMENTED |

<div align="center">
  <img src="assets/readme/utic-3d-showcase.svg" alt="UTIC — Engineered for Trust, animated 3D assurance emblem" width="100%" />
  <br />
  <h1>United Team for Inspection &amp; Certification</h1>
  <p><strong>Engineered for Trust. Proven by Evidence.</strong></p>
  <p>
    <a href="https://moh222salah.github.io/united-team/"><strong>Explore the live static edition ↗</strong></a>
    &nbsp;·&nbsp;
    <a href="#architecture">Architecture</a>
    &nbsp;·&nbsp;
    <a href="#run-locally">Run locally</a>
    &nbsp;·&nbsp;
    <a href="#api-surface">API reference</a>
  </p>
  <br />
  <img alt="CI workflow" src="https://img.shields.io/github/actions/workflow/status/moh222salah/united-team/ci.yml?branch=main&label=CI&logo=githubactions&logoColor=white" />
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-111111?logo=nextdotjs&logoColor=white" />
  <img alt="React 19" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" />
  <img alt="Laravel 13" src="https://img.shields.io/badge/Laravel-13-FF2D20?logo=laravel&logoColor=white" />
  <img alt="PostgreSQL 16" src="https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white" />
  <img alt="Languages" src="https://img.shields.io/badge/Languages-Arabic%20%2F%20English-0D8A70" />
  <img alt="Responsive" src="https://img.shields.io/badge/Layout-RTL%20%2F%20LTR-C49A42" />
</div>

---

## Live deployment

| | |
|---|---|
| Live site | https://united-team-psi.vercel.app |
| Host | Vercel project `united-team`, root directory `apps/web` |
| Database | Neon Postgres attached through the Vercel Marketplace (`DATABASE_URL`) |
| Console | `/ar/admin` or `/en/admin` |
| Certificate verification | `/ar/verify` or `/en/verify` (try `UTIC-DEMO-0001`) |

The deployed application is the Next.js app in `apps/web`. It reads and writes Postgres directly
(`pg` pool in `apps/web/src/lib/db.ts`), creates its own tables and seed on first request
(`apps/web/src/lib/schema.ts`), and keeps the administrator session in a signed HttpOnly cookie
with scrypt password hashes. The seeded owner row is created once and is never overwritten, so a
rotated password survives every deployment.

Environment for a Vercel deployment:

```text
DATABASE_URL    Postgres connection string (Neon provides it)
SESSION_SECRET  long random string used to sign the session cookie
```

**The Laravel API in `apps/api` is not used by the deployed application.** It remains in the
repository for the Docker Compose stack described below, and the Next.js route handlers now cover
everything the deployed app needs. Nothing in the live site calls PHP.

### What works, and what does not

| Area | State |
|---|---|
| Bilingual public site (Arabic RTL, English LTR, light and dark) | Works |
| Certificate verification against Postgres | Works |
| Enquiry forms (quotation, contact, partner, career) with validation and honeypot | Works, rows land in the console |
| Admin console: requests, status changes, certificates, articles, statistics | Works |
| Change the console password from the dashboard | Works, and signs every session out |
| Password reset by email | Not built |
| File uploads on the careers form | Not built; the CV field takes a URL |
| Transactional email on a new enquiry | Not built; a new enquiry appears in the console only |
| Rate limiting on the public forms | Not built; validation and the honeypot only |
| The Laravel API and the Docker Compose stack | Present and tested locally, not part of the Vercel deployment |
| Static edition on GitHub Pages | Unchanged, still served separately from the live app |
| Seeded content | Two certificates marked `UTIC-DEMO-` and four short articles, meant to be replaced from the console |

---

## The platform

**UTIC (United Team for Inspection and Certification)** is a bilingual digital platform for presenting conformity-assessment services and managing the workflows behind them. The repository contains two presentation experiences, a Laravel API, an authenticated administration area, and a Docker-based local stack.

The experience is built around a single principle: technical confidence should be clear, traceable, and grounded in evidence.

### At a glance

| Experience | What it provides |
|---|---|
| Corporate website | Services, industries, technical capabilities, accreditation information, insights, FAQs, contact and certificate enquiries |
| Arabic / English | Localized routes, translated content, RTL and LTR layouts |
| Admin dashboard | Request tracking, certificate records, article management and operational statistics |
| Public API | Certificate lookup, published articles and enquiry submission |
| Static edition | A no-build HTML/CSS/JavaScript edition, independently hosted on GitHub Pages |
| Local infrastructure | Next.js, Laravel and PostgreSQL orchestrated with Docker Compose |

### Service portfolio

<div align="center">

| Inspection | Product certification | ISO management systems |
|:---:|:---:|:---:|
| Calibration &amp; testing | Proficiency testing | Training |

</div>

The content model also includes five industry categories and a separate **sector request** option for enquiries that do not fit the listed categories.

## Visual system

The shared visual direction is **Obsidian Emerald**: deep petroleum green, emerald accents, champagne gold, precise technical linework, layered surfaces and restrained motion.

- **Typography:** Fraunces, Instrument Sans and Noto Kufi Arabic.
- **Themes:** light and dark, with the selected preference retained locally.
- **Languages:** Arabic and English, including direction-aware layouts.
- **Interaction:** responsive navigation, service details, tabbed content, reveal effects, accordions and certificate enquiry flows.
- **Motion accessibility:** key reveal and transition effects respond to the user's reduced-motion preference.

The animated 3D emblem above is an original SVG asset stored in the repository. The README itself remains a GitHub-rendered document: its animation is delivered by the embedded SVG, not by JavaScript, WebGL or an executable Markdown page.

## Architecture

The repository keeps the public experience, server-side session boundary, API and persistence layer separate.

<div align="center">
  <img src="assets/readme/architecture.svg" alt="UTIC system architecture: browser, Next.js, secure BFF, Laravel API, PostgreSQL and the separate static edition" width="100%" />
</div>

### Application layers

| Layer | Implementation | Responsibility |
|---|---|---|
| Web application | Next.js App Router, React, TypeScript, Tailwind CSS v4 | Localized public pages and admin interface |
| Locale routing | `apps/web/src/proxy.ts` | Routes visitors to `/ar` or `/en` |
| BFF / session boundary | Next.js route handlers | Forwards approved API requests and keeps the Sanctum token in an HttpOnly cookie |
| API | Laravel 13 REST + Sanctum (Docker stack only) | Validation, certificate lookup, articles, forms and protected admin resources. The Vercel deployment does not call it; Next.js route handlers talk to Postgres instead. |
| Database | PostgreSQL 16 | Users, submissions, certificates and articles |
| Containers | Docker Compose | Runs web, API and database services together |

### Repository map

```text
.
├── index.html                  # Static bilingual website
├── assets/
│   ├── css/styles.css          # Static edition design system
│   ├── js/
│   │   ├── config.js           # Contact, social and optional endpoints
│   │   ├── data.js             # Static edition content and translations
│   │   └── main.js             # Static edition interactions
│   ├── img/                    # Hero scenes and favicon
│   ├── fonts/                  # Local variable fonts and licences
│   └── readme/                 # README visual assets
├── apps/
│   ├── web/
│   │   ├── src/app/[locale]/   # Arabic and English routes
│   │   ├── src/app/api/        # Login, logout and BFF handlers
│   │   ├── src/components/     # Shared UI components
│   │   └── src/lib/            # Content, locale and API helpers
│   └── api/
│       ├── app/                # Controllers, middleware and models
│       ├── database/           # Migrations and seeders
│       ├── routes/api.php      # Versioned REST endpoints
│       └── tests/              # API feature tests
├── docker-compose.yml
└── .github/workflows/ci.yml
```

## Technology

| Area | Technology |
|---|---|
| Frontend | Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 |
| Backend | PHP 8.4 · Laravel 13 · Laravel Sanctum |
| Database | PostgreSQL 16 |
| Authentication boundary | Sanctum bearer token held by a Next.js HttpOnly cookie |
| Deployment packaging | Docker Compose · multi-stage web image |
| Quality workflow | GitHub Actions · TypeScript / ESLint · Next.js build · Laravel tests |

## Run locally

### Requirements

- Docker Engine and the Docker Compose plugin.
- Git.

### 1. Get the project

```bash
git clone https://github.com/moh222salah/united-team.git
cd united-team
```

### 2. Configure the environment

```bash
cp .env.example .env
```

Edit `.env` before starting the stack. Set a strong, unique PostgreSQL password and replace the sample admin email and password. Keep this file private and never commit real secrets.

### 3. Start the stack

```bash
docker compose up --build
```

The Compose stack starts PostgreSQL, the Laravel API and the Next.js web application. The API container waits for the database health check, then runs migrations and seeders before serving requests.

| Service | Local address |
|---|---|
| Web application | [http://localhost:3000](http://localhost:3000) |
| API | [http://localhost:8000](http://localhost:8000) |
| API health | [http://localhost:8000/up](http://localhost:8000/up) |

The web proxy selects an Arabic or English route based on the incoming language preference. You can also open `/ar` or `/en` directly.

### 4. Stop the stack

```bash
docker compose down
```

To remove the local PostgreSQL volume as well, use `docker compose down -v`. **This deletes local database data.**

## Admin dashboard

Open `/ar/admin` or `/en/admin` and sign in using the administrator configured through `ADMIN_EMAIL` and `ADMIN_PASSWORD`.

The current dashboard provides:

- Overview statistics for new and total requests, certificates and articles.
- Submission review and status updates: `new`, `in_review`, `quoted` and `closed`.
- Certificate record creation and deletion.
- Article creation and deletion, with Arabic and English title, excerpt and body fields.
- Sign-in and sign-out through the Next.js authentication routes.

The browser does not receive the stored API token as a JavaScript-readable cookie. The Next.js route handlers keep it in an HttpOnly cookie and forward it to protected Laravel endpoints.

## API surface

All API routes are versioned under `/api/v1`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/certificates/verify/{number}` | Public | Check certificate status and return its published details |
| GET | `/articles` | Public | List published articles |
| GET | `/articles/{slug}` | Public | Retrieve a published article |
| POST | `/forms/{type}` | Public, rate-limited | Submit quotation, contact, partner or career enquiries |
| POST | `/auth/login` | Public, rate-limited | Authenticate an administrator |
| GET | `/auth/me` | Authenticated admin | Return the current admin identity |
| POST | `/auth/logout` | Authenticated admin | Revoke the active token |
| GET | `/admin/stats` | Authenticated admin | Dashboard statistics |
| GET | `/admin/submissions` | Authenticated admin | Paginated enquiry list |
| PATCH | `/admin/submissions/{id}` | Authenticated admin | Update enquiry status |
| REST | `/admin/certificates` | Authenticated admin | Manage certificate records |
| REST | `/admin/articles` | Authenticated admin | Manage article records |

The Next.js BFF exposes only explicitly allowed public and private API paths. Private requests require the HttpOnly session cookie and are forwarded with the Sanctum bearer token.

## Static website edition

The repository root also contains a separate static site:

- Entry point: `index.html`
- Styles: `assets/css/styles.css`
- Behaviour: `assets/js/main.js`
- Content and translations: `assets/js/data.js`
- Site settings: `assets/js/config.js`

It requires no Node.js build. To preview it locally from the repository root:

```bash
python -m http.server 5500
```

Then open [http://localhost:5500](http://localhost:5500).

The static edition is published independently at **[moh222salah.github.io/united-team](https://moh222salah.github.io/united-team/)**. Its optional `formEndpoint` and `verifyEndpoint` values are configured in `assets/js/config.js`. When those values are empty, the static contact form prepares an email and certificate enquiries require manual confirmation; it does not silently claim to validate a certificate against a live registry.

## Quality checks

The repository's GitHub Actions workflow runs the following checks:

**Web**
```bash
cd apps/web
npm install
npm run lint
npm run build
```

**API**
```bash
cd apps/api
composer install --no-interaction --prefer-dist
php artisan test
```

See the live [CI workflow](https://github.com/moh222salah/united-team/actions/workflows/ci.yml) for the latest result. A green Pages deployment does not, by itself, mean the API test job has passed.

## Operational notes

- **Change sample credentials:** replace the example admin credentials and database password before any shared or production deployment.
- **Demo seed data:** the database seeder creates clearly labelled demo certificates and sample articles. Replace or remove demo records before using the certificate lookup for real customers.
- **Certificate truth:** only records in the API database determine the API verification result. The static edition does not have a live registry connection unless one is configured.
- **Production readiness:** configure HTTPS, production secrets, backups, database access controls, monitoring, mail delivery and the intended deployment target before public production use.
- **Content accuracy:** confirm the current accreditation / registration scope with the relevant authority before publishing claims about a service or approval.

## الموجز بالعربية

منصة **الفريق المتحد للتفتيش والتصديق UTIC** تتضمن موقعًا ثنائي اللغة (العربية والإنجليزية)، وواجهة ثابتة مستقلة، وتطبيق Next.js، وواجهة API باستخدام Laravel، ولوحة تحكم لإدارة الطلبات والشهادات والمقالات، وقاعدة بيانات PostgreSQL.

- تشغيل المشروع محليًا: `docker compose up --build`.
- الواجهة الثابتة: [فتح الموقع](https://moh222salah.github.io/united-team/).
- لوحة الإدارة: `/ar/admin` أو `/en/admin`.
- إعدادات الواجهة الثابتة: `assets/js/config.js`.
- يجب تغيير بيانات الدخول التجريبية واستبدال سجلات الشهادات التجريبية قبل الاستخدام الفعلي.

---

<div align="center">
  <strong>UTIC · Precision in Quality. Confidence in Results.</strong>
  <br />
  <sub>Independent assessment · Defined scope · Evidence-led decisions</sub>
  <br /><br />
  <a href="https://github.com/moh222salah/united-team">Source repository</a>
  &nbsp;·&nbsp;
  <a href="https://moh222salah.github.io/united-team/">Static website</a>
</div>
