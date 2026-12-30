import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_URL = 'https://zenithway.online';

const STATIC_ROUTE_META = [
  {
    route: 'products',
    title: 'Products | ZenithWay Solutions',
    description:
      'Explore ZenithWay Solutions products: NFC Smart Card (₹199 / ₹349 / ₹499 packs), FarmCargo agricultural procurement intelligence, and ToolSaga browser-private Indian daily utilities.',
  },
  {
    route: 'products/nfc-smart-card',
    title: 'NFC Smart Card | ZenithWay Solutions',
    description:
      'Unified contactless NFC Smart Card for dual-mode business and personal profiles. Order Single (₹199), Duo (₹349), or Team (₹499) packs via Razorpay.',
  },
  {
    route: 'products/farmcargo',
    title: 'FarmCargo | ZenithWay Solutions',
    description:
      'Agricultural procurement intelligence and operations management platform transforming harvest planning, arrival prediction, slot scheduling, weighing, and payment tracking.',
  },
  {
    route: 'products/toolsaga',
    title: 'ToolSaga | ZenithWay Solutions',
    description:
      'Free, 100% browser-private Indian daily utility hub (toolsaga.in): Exam Photo & PDF Resizer, Passport Photo Maker, EMI/GST/Age/CGPA/Land/Salary Calculators, ATS Resume, GST Invoice, Gold & Fuel Rates, and Govt Exam Alerts.',
  },
  {
    route: 'products/lostpoll',
    title: 'LostPoll | ZenithWay Solutions',
    description:
      'Classroom polls with complete attendance clarity (poll.signbridge.click): separate tables per classroom, live sync, student invite links, polled & unpolled lists, and PDF reports.',
  },
  {
    route: 'solutions',
    title: 'Solutions | ZenithWay Solutions',
    description:
      'Overview of ZenithWay Solutions offerings and engagement framework. Bracketed placeholders mark service details awaiting owner confirmation.',
  },
  {
    route: 'about',
    title: 'About Us | ZenithWay Solutions',
    description:
      'Learn about ZenithWay Solutions, formerly SignBridge—our brand identity, tagline, transition to zenithway.online, and Erode contact location.',
  },
  {
    route: 'approach',
    title: 'Our Approach | ZenithWay Solutions',
    description:
      'See how ZenithWay Solutions organizes work from discovery and planning through execution, quality checks, and ongoing care.',
  },
  {
    route: 'contact',
    title: 'Contact | ZenithWay Solutions',
    description:
      'Contact ZenithWay Solutions at 9715915555, 9842253267, or signbridge.aiauto@gmail.com. Located at 188/2, Kokkarayanpettai, Pappalayam, Erode.',
  },
  {
    route: 'privacy-policy',
    title: 'Privacy Policy | ZenithWay Solutions',
    description:
      'Draft privacy policy template for ZenithWay Solutions (zenithway.online) covering inquiries, contact details, and editable legal placeholders.',
  },
  {
    route: 'terms-of-use',
    title: 'Terms of Use | ZenithWay Solutions',
    description:
      'Draft terms of use template for the ZenithWay Solutions website at zenithway.online with editable legal jurisdiction placeholders.',
  },
  {
    route: 'accessibility',
    title: 'Accessibility Statement | ZenithWay Solutions',
    description:
      'Accessibility commitment and implemented practices on zenithway.online, with verified contact channels for reporting barriers.',
  },
];

function escapeAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function staticRouteMetaPlugin() {
  return {
    name: 'zenithway-static-route-meta',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const template = fs.readFileSync(indexPath, 'utf8');

      for (const page of STATIC_ROUTE_META) {
        const canonical = `${SITE_URL}/${page.route}`;
        const html = template
          .replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
          .replace(
            /<meta name="description" content="[^"]*">/,
            `<meta name="description" content="${escapeAttr(page.description)}">`
          )
          .replace(
            /<link rel="canonical" href="[^"]*">/,
            `<link rel="canonical" href="${canonical}">`
          )
          .replace(
            /<meta property="og:url" content="[^"]*">/,
            `<meta property="og:url" content="${canonical}">`
          )
          .replace(
            /<meta property="og:title" content="[^"]*">/,
            `<meta property="og:title" content="${escapeAttr(page.title)}">`
          )
          .replace(
            /<meta property="og:description" content="[^"]*">/,
            `<meta property="og:description" content="${escapeAttr(page.description)}">`
          )
          .replace(
            /<meta name="twitter:title" content="[^"]*">/,
            `<meta name="twitter:title" content="${escapeAttr(page.title)}">`
          )
          .replace(
            /<meta name="twitter:description" content="[^"]*">/,
            `<meta name="twitter:description" content="${escapeAttr(page.description)}">`
          );

        const targetDir = path.join(distDir, page.route);
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
      }

      // Generate noindex 404 fallback page without canonical tag
      const notFoundHtml = template
        .replace(/<title>[^<]*<\/title>/, '<title>Page Not Found | ZenithWay Solutions</title>')
        .replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex, follow">')
        .replace(/<link rel="canonical" href="[^"]*">\s*/, '');
      fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticRouteMetaPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist',
  },
  server: {
    host: true,
    allowedHosts: true,
  },
});
