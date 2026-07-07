# 🐾 Vet Clinic Website — Build Prompt

> **How to use this file:** Fill in the table below, then copy this ENTIRE file and paste it as your first message to Claude Code in the project folder where you want the website built. Everything below the table is instructions for Claude — you don't need to edit it.

---

## ⚠️ FILL IN FIRST — Clinic Details

| Detail | Your answer (leave blank to use the default) |
|---|---|
| Clinic name | ______________ *(default: "Harbor Paws Veterinary Clinic")* |
| City / area | ______________ *(default: "your city")* |
| Address | ______________ *(default: placeholder address)* |
| Phone | ______________ *(default: placeholder number)* |
| WhatsApp (if used) | ______________ |
| Opening hours | ______________ *(default: Mon–Sat 9:00–20:00, Sun closed)* |
| Vets / staff names & titles | ______________ *(default: 3 fictional vets, clearly marked as placeholders)* |
| Services offered | ______________ *(default: wellness exams, vaccinations, dental care, surgery, grooming, diagnostics)* |
| Rough prices (optional) | ______________ *(default: tasteful "from AED/USD —" placeholders)* |
| Instagram / socials | ______________ |

Any blank row: use the default and mark it in the code with a `<!-- TODO: replace with real detail -->` comment so it's easy to find later.

---

## Your Mission

You are building a **warm, trustworthy, conversion-focused website for a real veterinary clinic**. The visitor is often an anxious pet parent on a phone. Every design decision should do two things: **calm them down** and **get them to book an appointment**.

**Before writing any code:** invoke the `frontend-design` skill, and check the `brand_assets/` folder — if a real logo, colors, or photos exist there, use them everywhere instead of placeholders. Also read `CLAUDE.md` if present in the repo and follow its workflow rules (local server, screenshot loop).

## Site Map — 4 Pages

Build these as separate HTML files sharing an identical sticky header and footer:

1. `index.html` — Home
2. `services.html` — Services & Pricing
3. `about.html` — About & Team
4. `contact.html` — Contact & Booking

**Header (every page):** logo left; nav links (Home, Services, About, Contact); a visually distinct **"Book Appointment"** pill button right (primary accent color — nothing else in the nav competes with it); click-to-call phone number. Sticky on scroll with a subtle backdrop blur. On mobile: hamburger menu, but the Book button stays visible.

**Footer (every page):** logo + one-line tagline, quick links, opening-hours table, address with a map placeholder image, phone + WhatsApp, social icons, small "© {year} {clinic name}".

## Design Direction — Warm & Friendly

This is the researched style that top-rated vet websites use: **calming, low-saturation, warm, and human** — never clinical-cold, never generic-template.

- **Palette (exact tokens, derive shades from these):**
  - `#5C7C6F` sage green — primary (buttons, links, headings accents)
  - `#F7F3EC` warm cream — page background (never pure white `#FFFFFF` for full backgrounds)
  - `#E8A87C` soft terracotta — secondary accent (highlights, icons, hover states)
  - `#2F3E36` deep pine — headings and body text (never pure black)
  - Use tints of sage/cream for section alternation so the page has rhythm.
- **Typography:** pair a warm serif display font for headings (e.g. Fraunces or Lora via Google Fonts) with a rounded, friendly sans for body (e.g. Nunito Sans or Plus Jakarta Sans). Tight tracking (`-0.03em`) on large headings, `1.7` line-height on body.
- **Shape language:** generous border-radius (16–24px on cards, full-round on buttons), organic blob shapes behind photos, subtle paw-print or leaf SVG accents used sparingly (2–3 per page max — charming, not childish).
- **Photography:** big, emotional pet photos (placehold.co placeholders with descriptive text like `happy golden retriever with vet`). Every photo gets a warm gradient overlay (`from-black/40` bottom) or a sage color-treatment layer with `mix-blend-multiply` so images feel like one family.
- **Depth:** layered, sage-tinted soft shadows — never flat `shadow-md`.

## Page-by-Page Requirements

### 1. Home (`index.html`)
- **Hero (above the fold, this is the money section):** large emotional pet photo; headline that leads with care, not services (e.g. *"Gentle care for the ones who can't tell you where it hurts"*); one supporting sentence; **"Book Appointment" primary button + phone number both visible without scrolling** — on mobile too. Top vet sites put booking one tap away within one second of load.
- **Trust strip** directly under the hero: 3–4 stats (years caring for pets, pets treated, ★ rating, "walk-ins welcome" or similar).
- **Services preview:** 4–6 cards with icon, name, one plain-English line, linking to `services.html`.
- **"Why pet parents choose us":** 3 short value points (gentle handling, transparent pricing, modern equipment) with small illustrations/icons.
- **Meet the vets preview:** 2–3 team cards linking to `about.html`.
- **Testimonials:** 3 pet-parent quotes with pet name + photo thumbnail ("— Sarah & Biscuit 🐕"). Real-feeling, specific placeholder quotes, not "Great service!!".
- **Final CTA band:** full-width sage section — "Ready to give {pet} the best care?" + Book button + phone.

### 2. Services & Pricing (`services.html`)
- Small page hero with title + one warm sentence.
- **Card grid of services** (from the fill-in table): each card = icon, service name, 2–3 plain-English sentences (no medical jargon — say "teeth cleaning to prevent pain and bad breath", not "prophylactic dental scaling"), and a **transparent "from —" price**. Pricing transparency is a top trust factor pet owners look for.
- Each card's CTA: "Book this service" → `contact.html` (pre-select via `?service=` query param if easy).
- End with a short FAQ (4–5 questions: first visit, payment, vaccination schedule, do you treat exotic pets).

### 3. About & Team (`about.html`)
- **Clinic story:** 2–3 warm paragraphs + photo of the clinic (placeholder). Values row (compassion, honesty, expertise).
- **Team cards:** photo, name, credentials, one-line specialty, and **one humanizing detail** — e.g. *"Favorite patient: a parrot named Bruno"*. This detail is what makes the best vet team pages memorable.
- Note in a code comment: replace placeholder headshots with real photos ASAP — real photography outperforms stock on trust more than any other single change.

### 4. Contact & Booking (`contact.html`)
- **Booking form** (the page's centerpiece, works on mobile one-handed): owner name, phone, pet name, pet type (dropdown: dog / cat / bird / other), service (dropdown from services list), preferred date + time, "notes to the doctor" textarea. Big friendly submit button ("Request Appointment"); on submit show an inline success message (no backend — `preventDefault` + confirmation UI).
- Beside/below the form: click-to-call phone (`tel:` link), WhatsApp link if provided, hours table, address + map placeholder.
- **"Your first visit" section:** 3 friendly steps (what to bring, what happens, how long it takes) — this calms first-time pet parents and reduces no-shows.

## Conversion & Trust Rules (non-negotiable)

1. A **Book Appointment** action is visible within one second on every page, at every scroll position (sticky header button counts).
2. **Mobile-first**: 60%+ of vet-site traffic is phones. Build and screenshot mobile *first*, then desktop.
3. Phone number is always a tappable `tel:` link.
4. Calm > loud: low-saturation palette, generous whitespace, no aggressive popups, no autoplaying anything.
5. Plain English everywhere — write for a worried pet owner, not a vet conference.

## Craft Guardrails

- Never use default Tailwind palette colors (blue-600, indigo-500…) — only the brand tokens above.
- Never `transition-all`; animate only `transform` and `opacity` with spring-style easing.
- Every clickable element has hover, focus-visible, and active states.
- Layered color-tinted shadows; surfaces follow a base → elevated → floating system.
- Consistent spacing scale — pick tokens and stick to them.
- Tailwind CSS via CDN, all styles in the HTML files unless the repo's CLAUDE.md says otherwise.

## Build & QA Workflow

1. Serve on localhost (never screenshot `file:///`).
2. Screenshot every page at **390px (mobile)** and **1440px (desktop)**; read the screenshots and fix visual issues; repeat at least 2 rounds per page.
3. Check specifically: hero CTA above the fold on mobile, nav doesn't overflow, form usable one-handed, photos have overlays, footer hours legible.

## Definition of Done

- [ ] 4 pages, identical header/footer, all nav links work
- [ ] Book Appointment button in sticky header on every page
- [ ] Home hero: photo + headline + Book CTA + phone above the fold (mobile & desktop)
- [ ] Services with plain-English copy and "from —" pricing
- [ ] Team cards with credentials + humanizing detail; testimonials with pet names
- [ ] Booking form with pet type/service dropdowns and inline success state
- [ ] Warm sage/cream/terracotta palette, serif+sans pairing, rounded shape language
- [ ] All blank fill-in details marked with `<!-- TODO: replace with real detail -->`
- [ ] 2+ screenshot-fix rounds per page at 390px and 1440px, no visible issues left
