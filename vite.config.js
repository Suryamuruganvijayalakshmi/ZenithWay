import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGE_META } from './src/data/contentData.js';
import { PRODUCTS_DATA } from './src/data/products.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_URL = 'https://zenithway.online';

function escapeAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function escapeText(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildProductJsonLd(product, canonical) {
  const ld = {
    '@context': 'https://schema.org',
    '@type': product.hasCheckout ? 'Product' : product.externalUrl ? 'WebApplication' : 'SoftwareApplication',
    name: product.externalUrl ? product.name : `ZenithWay Technologies ${product.name}`,
    description: product.shortDescription,
    url: product.externalUrl || canonical,
    image: `${SITE_URL}${product.image}`,
    brand: {
      '@type': 'Brand',
      name: 'ZenithWay Technologies',
    },
  };

  if (product.hasCheckout && product.packs?.length) {
    // Verified original pack prices only — no fabricated availability, ratings, or reviews
    ld.offers = product.packs.map((pack) => ({
      '@type': 'Offer',
      name: pack.label,
      price: String(pack.price),
      priceCurrency: 'INR',
      url: canonical,
    }));
  } else if (product.externalUrl) {
    ld.applicationCategory = 'UtilitiesApplication';
    ld.isAccessibleForFree = true;
    ld.operatingSystem = 'Web';
  } else {
    ld.applicationCategory = 'BusinessApplication';
  }

  return JSON.stringify(ld);
}

function buildBreadcrumbJsonLd(entry, canonical) {
  const items = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
  ];
  if (entry.product) {
    items.push({ '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products/` });
    items.push({ '@type': 'ListItem', position: 3, name: entry.product.name, item: canonical });
  } else {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: entry.meta.title.split('|')[0].trim(),
      item: canonical,
    });
  }
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  });
}

function buildStaticRoutes() {
  const routes = [
    { route: 'products', meta: PAGE_META.products, ogType: 'website' },
    { route: 'solutions', meta: PAGE_META.solutions, ogType: 'website' },
    { route: 'approach', meta: PAGE_META.approach, ogType: 'website' },
    { route: 'about', meta: PAGE_META.about, ogType: 'website' },
    { route: 'contact', meta: PAGE_META.contact, ogType: 'website' },
    { route: 'privacy-policy', meta: PAGE_META.privacy, ogType: 'website' },
    { route: 'terms-of-use', meta: PAGE_META.terms, ogType: 'website' },
    { route: 'accessibility', meta: PAGE_META.accessibility, ogType: 'website' },
  ];

  for (const product of PRODUCTS_DATA) {
    routes.push({
      route: `products/${product.slug}`,
      meta: {
        title: `${product.name} | ZenithWay Technologies`,
        description: product.shortDescription,
      },
      ogType: product.hasCheckout ? 'product' : 'website',
      product,
    });
  }

  return routes;
}

function staticRouteMetaPlugin() {
  return {
    name: 'zenithway-static-route-meta',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const template = fs.readFileSync(indexPath, 'utf8');

      for (const entry of buildStaticRoutes()) {
        // Exact final 200 OK trailing-slash canonical URL (matches Cloudflare Assets)
        const canonical = `${SITE_URL}/${entry.route}/`;
        let html = template
          .replace(/<title>[^<]*<\/title>/, `<title>${escapeText(entry.meta.title)}</title>`)
          .replace(
            /<meta name="description" content="[^"]*">/,
            `<meta name="description" content="${escapeAttr(entry.meta.description)}">`
          )
          .replace(
            /<link rel="canonical" href="[^"]*">/,
            `<link rel="canonical" href="${canonical}">`
          )
          .replace(
            /<meta property="og:type" content="[^"]*">/,
            `<meta property="og:type" content="${entry.ogType}">`
          )
          .replace(
            /<meta property="og:url" content="[^"]*">/,
            `<meta property="og:url" content="${canonical}">`
          )
          .replace(
            /<meta property="og:title" content="[^"]*">/,
            `<meta property="og:title" content="${escapeAttr(entry.meta.title)}">`
          )
          .replace(
            /<meta property="og:description" content="[^"]*">/,
            `<meta property="og:description" content="${escapeAttr(entry.meta.description)}">`
          )
          .replace(
            /<meta name="twitter:title" content="[^"]*">/,
            `<meta name="twitter:title" content="${escapeAttr(entry.meta.title)}">`
          )
          .replace(
            /<meta name="twitter:description" content="[^"]*">/,
            `<meta name="twitter:description" content="${escapeAttr(entry.meta.description)}">`
          );

        // Add BreadcrumbList JSON-LD for every inner route
        const breadcrumbLd = buildBreadcrumbJsonLd(entry, canonical);
        html = html.replace(
          '</head>',
          `    <script id="zenithway-breadcrumb-jsonld" type="application/ld+json">${breadcrumbLd}</script>\n</head>`
        );

        if (entry.product) {
          const ogImg = `${SITE_URL}${entry.product.image}`;
          const productLd = buildProductJsonLd(entry.product, canonical);
          html = html
            .replace(
              /<meta property="og:image" content="[^"]*">/,
              `<meta property="og:image" content="${ogImg}">`
            )
            .replace(
              /<meta property="og:image:alt" content="[^"]*">/,
              `<meta property="og:image:alt" content="${escapeAttr(entry.product.imageAlt || entry.product.name)}">`
            )
            .replace(
              /<meta name="twitter:image" content="[^"]*">/,
              `<meta name="twitter:image" content="${ogImg}">`
            )
            .replace(
              /<meta name="twitter:image:alt" content="[^"]*">/,
              `<meta name="twitter:image:alt" content="${escapeAttr(entry.product.imageAlt || entry.product.name)}">`
            )
            .replace(
              '</head>',
              `    <script id="zenithway-product-jsonld" type="application/ld+json">${productLd}</script>\n</head>`
            );
        }

        const targetDir = path.join(distDir, entry.route);
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
      }

      // Generate noindex 404 fallback page without canonical tag or og:url
      const notFoundHtml = template
        .replace(/<title>[^<]*<\/title>/, `<title>${escapeText(PAGE_META.notFound.title)}</title>`)
        .replace(
          /<meta name="description" content="[^"]*">/,
          `<meta name="description" content="${escapeAttr(PAGE_META.notFound.description)}">`
        )
        .replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex, follow">')
        .replace(/<link rel="canonical" href="[^"]*">\s*/, '')
        .replace(/<meta property="og:url" content="[^"]*">\s*/, '');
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
