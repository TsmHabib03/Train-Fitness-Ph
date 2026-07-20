# Roshan Gym

Marketing website for Roshan Gym — a budget-friendly gym at Juan Luna St. corner Bontoc St., Gagalangin, Tondo, Manila — plus the preserved source of a member-management dashboard.

```
site/         → the public website (deploy this)
dashboard/    → PHP QR-attendance & membership system, preserved for future development (NOT deployed)
CONTENT.md    → what's real vs. placeholder on the site, and where to replace it
```

## The website (`site/`)

Pure HTML/CSS/JS. No build step, no framework, no backend. Black/white/red design built around the Roshan Gym logo, with diagonal "blade seam" section cuts and a circular badge motif echoing the logo's barbell emblem.

### Architecture

The HTML is the single source of truth for content (kept static for SEO — nothing page-visible is rendered by JavaScript). CSS and JS are each organized as a small, dedicated system:

**`site/css/main.css`** — token-driven, layered: `tokens → fonts → reset/base → utilities → buttons → header → sections (hero…footer) → reduced motion`. Every color is an OKLCH custom property; there is no hardcoded color inside a component rule.

**`site/js/`** — one class per responsibility, wired together by a single `App`:

```
site/js/
  config/
    BrandConfig.js            Data model: the handful of brand facts JS itself needs
                               (map query, map iframe title). Page content stays in HTML.
  modules/
    NavigationController.js   Mobile nav: toggle, close-on-link-click, Escape-to-close
    HeaderScrollController.js Toggles the header's "scrolled" state
    ScrollRevealController.js IntersectionObserver-driven [data-reveal] fade/rise system
    MapLoader.js               Lazily injects the Google Maps iframe near the contact section
  App.js                      Controller: instantiates and initializes every module
  main.js                     Entry point — `new App().init()`
```

Everything degrades: without JavaScript the page is fully readable (reveals only apply once `App` adds the `.js` class).

**Run locally**

```sh
cd site
python -m http.server 8080
# open http://localhost:8080
```

**Deploy**

Upload the `site/` folder to any static host (Cloudflare Pages, Netlify, GitHub Pages, plain nginx). No build command; the publish directory is `site`. The `site/_headers` file adds security and caching headers on hosts that support it.

Only `site/` is published; `dashboard/` never ships.

### Before launch

- Review [`CONTENT.md`](CONTENT.md): rates, email, and opening hours are intentionally not published, and most photography is stock placeholder imagery (two program cards — Combat Sports and Group Fitness — currently show a "photo coming soon" placeholder instead of a photo).
- When a real domain exists, add a `<link rel="canonical">` and make `og:image` / `og:url` absolute in `site/index.html`.

## The dashboard (`dashboard/`)

A complete PHP application (QR check-in, attendance tracking, member management, admin dashboard) kept intact for a future phase. It is not wired to the website in any way.

### Architecture

Strict layered OOP, front-controller pattern (`public/index.php`):

```
src/
  Core/           Env, Session, Database (PDO), Config, Request, Validator, Csrf,
                  RateLimiter, Logger, View — framework-agnostic infrastructure
  Controllers/    Route-specific request handling (Auth, Member, Attendance, Dashboard)
  Services/       Business workflows (member CRUD, check-in logic, dashboard aggregation,
                  email alerts) — the only layer allowed to coordinate Repositories
  Repositories/   Data access, PDO prepared statements only
views/            Server-rendered PHP templates (Tailwind-based), composed from partials/
```

Flow: `public/index.php` → `Controllers` (auth + CSRF checks) → `Services` (business rules) → `Repositories` (prepared-statement queries) → `Views`. See `dashboard/docs/architecture.md` for the full write-up.

**Revive it later**

```sh
cd dashboard
composer install            # restores vendor/ from composer.lock
cp .env.example .env        # then fill in real values (APP_NAME defaults to "Roshan Gym")
# import database/schema.sql into MySQL, serve public/ with PHP 8+
```

See `dashboard/docs/` for admin, API, and setup documentation.
