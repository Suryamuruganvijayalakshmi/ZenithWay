# ZenithWay Technologies — Official Website

Official website for **ZenithWay Technologies** (formerly SignBridge) at **https://zenithway.online** — *“Your path to what’s next.”*

Built with React 19, Vite, React Router, and Tailwind CSS v4.

## Confirmed Business Details
- **Company:** ZenithWay Technologies (formerly SignBridge)
- **Tagline:** Your path to what’s next.
- **Website:** `zenithway.online`
- **Phone:** `9715915555`, `9842253267`
- **Email:** `signbridge.aiauto@gmail.com`
- **Address:** `188/2, Kokkarayanpettai, Pappalayam, Erode`

## Brand Palette (Approved Logo)
- **Navy:** `#18324D`
- **Teal:** `#13A89E` / `#42C4B2` (accessible text variant `#0D7A73`)
- **Blue:** `#2464C8` / `#4F91F7`
- **Gold:** `#F0B84B` (accessible text variant `#865904` on light surfaces)

## Routes
- `/` — Home (with brief “ZenithWay Technologies, formerly SignBridge” transition notice)
- `/solutions` — Solutions framework (editable placeholders)
- `/approach` — Delivery lifecycle, standards, and FAQ
- `/about` — Brand identity, `#rebrand` transition details, verified contact card, and editable profile slots
- `/contact` — Validated inquiry form (with direct `mailto:` handoff) and confirmed contact details
- `/privacy-policy` — Draft Privacy Policy template
- `/terms-of-use` — Draft Terms of Use template
- `/accessibility` — Accessibility Statement
- `*` — Branded 404 page (`noindex, follow`)

## Remaining Placeholders to Complete
1. `src/data/contentData.js` — Replace `SOLUTION_SLOTS` placeholders with confirmed services/offerings.
2. `src/data/siteConfig.js` — Fill in `contact.serviceRegions`, `contact.businessHours`, `socialLinks`, `jurisdiction`, and `legalEffectiveDate`.
3. `src/pages/AboutPage.jsx` — Replace Mission Statement, Company Story, and Leadership & Team placeholders.
4. `src/pages/HomePage.jsx` — Populate Client Stories once verified testimonials are approved.
5. Environment variable `VITE_CONTACT_ENDPOINT` — Optional HTTPS API endpoint if direct server-side form submission is preferred over `mailto:`.
6. Legal review — Review `/privacy-policy` and `/terms-of-use` with counsel before finalizing.

## Redirects (Single-Hop 301)
Configured in both `public/_redirects` and `src/worker.js`:
- `signbridge.click`, `www.signbridge.click`, `orders.signbridge.click` → `https://zenithway.online`
- `/products/*` (including old product URLs) → `https://zenithway.online/solutions`
- `/owner/*`, `/portal/*`, `/orders/*` → `https://zenithway.online/`

## Commands
```bash
npm install
npm run dev
npm run build
npm run preview
```
