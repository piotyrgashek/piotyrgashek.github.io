# Portfolio — piotyrgashek.github.io

One-page portfolio for **Petro Hashenko**, published on GitHub Pages at <https://piotyrgashek.github.io/>.

Zero-build static site: plain HTML/CSS/JS, no frameworks, no CDN, no external requests, no trackers. Deploys automatically from the `main` branch (root of this repo).

## Structure

| Path | What it is |
| --- | --- |
| `index.html` | The whole page; English copy is the default markup, every translatable string carries a `data-i18n` key |
| `css/styles.css` | Dark theme, layout, animations, responsive rules, `prefers-reduced-motion` fallbacks |
| `js/main.js` | EN/UA dictionary (`I18N`), language toggle, scroll reveals, stat counters, particle hero, sticky nav, scrollspy, mobile menu |
| `assets/photo.jpg` | Portrait (600px, JPEG q85) — source: `Documents/_cvs/CV-s/photo.png` |
| `assets/og-image.png` | 1200×630 social-share preview |
| `favicon.svg` | PH monogram |
| `robots.txt` | Allow all |

## How to edit content

- **English text** — edit it directly in `index.html` (it is the default language).
- **Ukrainian text** — the matching `data-i18n` key in the `uk` dictionary in `js/main.js`. If you change EN markup text, keep the EN dictionary value (`en` in `js/main.js`) in sync too, since the toggle overwrites `textContent` from the dictionary.
- **Stats counters** — `<span class="stat-value" data-count="320" data-suffix="k+">` in `index.html`; the animation reads `data-count` / `data-suffix`.
- **Photos** — replace `assets/photo.jpg`, keep the file name.
- **OG image** — regenerate `assets/og-image.png` at 1200×630.

## How to deploy

The repo is a GitHub **user site** (`<username>.github.io`), so Pages serves the `main` branch root:

1. Commit and push to `main` — the site redeploys within a minute or two.
2. If a deploy ever misbehaves: repo → **Settings → Pages** → *Build and deployment* → Source **Deploy from a branch**, branch **main**, folder **/ (root)**.

## Conventions

- Public repo: commit identity is repo-local — `Petro Hashenko <peter.hashenko@gmail.com>` (not the global work email).
- References section lists names/roles only; letters of recommendation are shared on request, never attached.
- No personal phone number anywhere; contact is email + LinkedIn + GitHub + Calendly.
