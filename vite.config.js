import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const STATIC_ROUTE_META = [
  {
    route: 'solutions',
    title: 'Solutions | ZenithWay Solutions',
    description:
      'Overview of ZenithWay Solutions offerings, focus areas, and engagement structure. Confirm exact service lines with the site owner prior to launch.',
  },
  {
    route: 'about',
    title: 'About Us | ZenithWay Solutions',
    description:
      'Learn about ZenithWay Solutions, our brand principles, visual identity, and commitment to clear, thoughtful delivery.',
  },
  {
    route: 'approach',
    title: 'Our Approach | ZenithWay Solutions',
    description:
      'Discover how ZenithWay Solutions moves from discovery and planning through execution, quality review, and ongoing support.',
  },
  {
    route: 'contact',
    title: 'Contact | ZenithWay Solutions',
    description:
      'Get in touch with ZenithWay Solutions. Send an inquiry or view business contact details and office placeholders.',
  },
  {
    route: 'privacy-policy',
    title: 'Privacy Policy | ZenithWay Solutions',
    description:
      'Draft privacy policy template for ZenithWay Solutions covering website inquiries, data handling, and editable legal placeholders.',
  },
  {
    route: 'terms-of-use',
    title: 'Terms of Use | ZenithWay Solutions',
    description:
      'Draft terms of use template for the ZenithWay Solutions website with editable legal jurisdiction and contact placeholders.',
  },
  {
    route: 'accessibility',
    title: 'Accessibility Statement | ZenithWay Solutions',
    description:
      'Learn about accessibility standards, keyboard navigation, contrast, and responsive design practices on the ZenithWay Solutions website.',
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
        const html = template
          .replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
          .replace(
            /<meta name="description" content="[^"]*">/,
            `<meta name="description" content="${escapeAttr(page.description)}">`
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

      // Generate noindex 404 fallback page
      const notFoundHtml = template
        .replace(/<title>[^<]*<\/title>/, '<title>Page Not Found | ZenithWay Solutions</title>')
        .replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex, follow">');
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
