# Website content — what's real, what's placeholder

Business facts below are the **real details** provided for Roshan Gym Manila (Gagalangin Tondo branch) and are live on the site (including the JSON-LD block in `<head>` of `site/index.html`). Anything marked *placeholder* should be replaced when official details are available.

## Real business facts (already on the site)

| Fact | Value used |
|---|---|
| Name | `Roshan Gym` (branch: Gagalangin, Tondo, Manila) |
| Category | Gym / Physical Fitness Center |
| Address | `2910 Ground Floor, Juan Luna St. corner Bontoc St., Gagalangin, Tondo, Manila, 1013` (beside Teaspoon Cafe) |
| Phone | `0935 255 1597` (tel links use `+639352551597`) |
| Instagram | `@roshanmanilagym` → `https://www.instagram.com/roshanmanilagym/` |
| Facebook communities | "ROSHAN GYM GAGALANGIN TONDO" (342 members), "ROSHAN GYM TONDO COMMUNITY" (286 members) — shown as text mentions; no confirmed group URLs, so none are linked |
| Disciplines | Modern gym equipment & bodybuilding, personal training (weight gain/loss), circuit & cross training, combat sports (boxing, Muay Thai, Taekwondo), group fitness (Zumba, dance, Aero/Taebo) |
| Service areas | Metro Manila, plus Navotas, Caloocan, and Malabon |
| Social proof | 100% Recommended · 489 Reviews |
| Price range | Budget-friendly (`$`) — shown qualitatively; no specific rates are published (see below) |

## Intentionally not published

- **Rates** — no prices are invented. The membership section (`#membership`) directs people to call, text, or message on Instagram for current daily/monthly options.
- **Email address** — none was provided, so no `mailto:` link exists anywhere on the site. Contact routes are phone/text, Instagram DM, and the two Facebook community groups.
- **Founding date** — not provided, so no "Since ____" copy appears.
- **Opening hours** — not confirmed, so not shown and not in JSON-LD.
- **Facebook group URLs** — only group names and member counts were provided, so they're shown as plain text, not links.

## Placeholders still to replace

| Item | Where | Note |
|---|---|---|
| Photography | `site/assets/img/*.webp` | Stock imagery reused from a prior gym site's shoot — representative only, not photos of the actual Gagalangin Tondo location. Replace with real gym photos, keep filenames + rough dimensions. |
| Combat Sports / Group Fitness photos | `site/assets/img/programs-combat.jpg`, `programs-groupfitness.jpg` | Freely-licensed stock photos (Pexels, free for commercial use, no attribution required — a solo boxer and a studio dance class), processed into a black/red/white duotone to match the logo palette. Representative only, not photos of the actual Gagalangin Tondo location or its members/coaches. Replace with real photos when available. |
| Canonical/OG URLs | `<head>` of `site/index.html` | No domain confirmed — canonical and `og:url` are omitted and `og:image` is relative; make them absolute at launch. |
| Logo assets | `site/assets/img/logo-lockup.png`, `favicon-32.png`, `favicon-16.png`, `apple-touch-icon.png`, `dashboard/public/assets/img/roshan-badge.png` | Cropped directly from the supplied logo JPG (`Roshan Gym Manila - Gagalangin Tondo.jpg`). The favicon crop is tightly zoomed and contrast-boosted since the full badge's fine detail (ring stroke, barbell knurling) turns illegible under 32px — still a compromise versus a proper simplified vector mark. Replace with a real vector/transparent export if one becomes available. |
