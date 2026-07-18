# Train Fitness Ph

Marketing website for Train Fitness Ph — a gym at 40 Judge Jimenez Kamuning Road, Quezon City — plus the preserved source of a future member-management system.

```
site/         → the public website (deploy this)
dashboard/    → PHP QR-attendance & membership system, preserved for future development (NOT deployed)
CONTENT.md    → what's real vs. placeholder on the site, and where to replace it
```

## The website (`site/`)

Pure HTML/CSS/JS. No build step, no framework, no backend. Black/white/red design built around the TF logo (`site/assets/img/logo.jpg`), with diagonal "blade seam" section cuts echoing the monogram.

**Run locally**

```sh
cd site
python -m http.server 8080
# open http://localhost:8080
```

**Deploy**

Upload the `site/` folder to any static host (Cloudflare Pages, Netlify, GitHub Pages, plain nginx). No build command; the publish directory is `site`. The `site/_headers` file adds security and caching headers on hosts that support it.

Only `site/` is published; `dashboard/` never ships.

## Before launch

- Review [`CONTENT.md`](CONTENT.md): rates and opening hours are intentionally not published, and the photography is stock placeholder imagery.
- When a real domain exists, add a `<link rel="canonical">` and make `og:image` / `og:url` absolute in `site/index.html`.

## The dashboard (`dashboard/`)

A complete PHP application (QR check-in, attendance tracking, member management, admin dashboard) kept intact for a future phase. It is not wired to the website in any way.

To revive it later:

```sh
cd dashboard
composer install            # restores vendor/ from composer.lock
cp .env.example .env        # then fill in real values
# import database/schema.sql into MySQL, serve public/ with PHP 8+
```

See `dashboard/docs/` for its original documentation.
