# ZenithWay Solutions — Official Website

A clean, responsive, accessible, SEO-ready website for **ZenithWay Solutions** (*“Your Path to What’s Next”*), built with React 19, Vite, React Router, and Tailwind CSS v4.

## Brand Palette (Approved Logo)
- **Navy:** `#18324D`
- **Teal:** `#13A89E` / `#42C4B2` (text variant `#0D7A73` for WCAG AA contrast)
- **Blue:** `#2464C8` / `#4F91F7`
- **Gold:** `#F0B84B` (text variant `#865904` on light surfaces)

## Routes
- `/` — Home
- `/solutions` — Solutions framework (editable placeholders)
- `/approach` — Delivery lifecycle, standards, and FAQ
- `/about` — Brand identity and editable organization profile
- `/contact` — Accessible inquiry form and editable business details
- `/privacy-policy` — Draft Privacy Policy template
- `/terms-of-use` — Draft Terms of Use template
- `/accessibility` — Accessibility Statement
- `*` — Branded 404 page (`noindex, follow`)

## Before Launch Checklist
1. Fill in verified business details inside `src/data/siteConfig.js`:
   - `siteUrl` & set `isDomainConfigured: true`
   - `legalName`, `jurisdiction`, `legalEffectiveDate`
   - `contact.email`, `contact.phone`, `contact.address`, `contact.serviceRegions`, `contact.businessHours`
   - `socialLinks` (verified `https://` URLs only)
   - Set `showPlaceholderNotice: false` once all placeholders are completed.
2. Replace editable solution slots in `src/data/contentData.js` (`SOLUTION_SLOTS`) with confirmed ZenithWay Solutions services/products.
3. Replace `[YOUR_DOMAIN_URL]` in `public/sitemap.xml` and uncomment the `Sitemap:` line in `public/robots.txt`.
4. Configure `VITE_CONTACT_ENDPOINT` in your hosting environment to enable live contact form submissions.
5. Review legal draft templates (`/privacy-policy` and `/terms-of-use`) with qualified legal counsel.

## Commands
```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deployment
- **Cloudflare Pages:** Connect the repo, set build command `npm run build` and output directory `dist`. Single-hop 301 redirects from `public/_redirects` and security headers from `public/_headers` apply automatically.
- **Cloudflare Workers:** Run `npm run deploy` using `wrangler.jsonc` and `src/worker.js`.
