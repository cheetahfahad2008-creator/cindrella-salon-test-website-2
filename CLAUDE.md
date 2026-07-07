# Cinderella Beauty Center — cinderellabeautysalon.com

Single-page static site for a beauty salon in Doha, Qatar. No build step, no framework.

## Structure
- `index.html` — the whole site (one page, anchor-link sections)
- `css/styles.css` — all styles; brand palette defined in `:root` (plum/rose/linen)
- `js/main.js` — nav, EN/AR language toggle, WhatsApp booking form, map card
- `images/` — optimized WebP assets (kebab-case names)
- `brand_assets/` — original logo and brand guidelines (source files, don't reference directly)
- `tools/screenshot.js` — dev-only Puppeteer screenshot helper

## Conventions
- **Bilingual EN/AR**: every user-visible string carries `data-en` / `data-ar` attributes; `setLang()` in `js/main.js` swaps text and flips `dir` to `rtl`. When adding text, always add both attributes and check the RTL layout.
- `|` inside `data-en`/`data-ar` becomes a `<br>`.
- Images: convert to WebP before adding (max ~1200px wide, quality ~80), kebab-case filenames, real `<img>` with `alt` + `loading="lazy"` for below-fold content.
- Booking has no backend — the form composes a WhatsApp message to +974 3399 4471.

## Local dev
```
npx http-server -p 8080        # serve the site
node tools/screenshot.js       # full-page screenshot (needs npm install)
```

## Deploy
Hosted on Netlify (`netlify.toml` holds headers/redirects). Deploys are pushed manually with the Netlify CLI — pushing to GitHub does not update the live site by itself.
