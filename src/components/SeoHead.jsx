import { useEffect } from 'react';
import { SITE_CONFIG, getCanonicalUrl, getVerifiedStructuredData } from '../data/siteConfig.js';

function upsertMeta(attrName, attrValue, content) {
    if (!content) return;
    let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
    if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
    }
    el.setAttribute('content', content);
}

function upsertLink(rel, href) {
    const existing = document.head.querySelector(`link[rel="${rel}"]`);
    if (!href) {
        if (existing) existing.remove();
        return;
    }
    const el = existing || document.createElement('link');
    el.setAttribute('rel', rel);
    el.setAttribute('href', href);
    if (!existing) document.head.appendChild(el);
}

/**
 * Updates document title, meta description, canonical URL (trailing-slash 200 OK),
 * Open Graph, Twitter Card metadata, robots directive, and verified-only JSON-LD.
 */
export default function SeoHead({
    title,
    description,
    path = '/',
    noindex = false,
    ogType = 'website',
    imagePath = null,
}) {
    useEffect(() => {
        document.title = title;

        upsertMeta('name', 'description', description);
        upsertMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');

        // Open Graph metadata
        upsertMeta('property', 'og:site_name', SITE_CONFIG.name);
        upsertMeta('property', 'og:type', ogType);
        upsertMeta('property', 'og:title', title);
        upsertMeta('property', 'og:description', description);

        // Twitter / X Card metadata
        upsertMeta('name', 'twitter:card', 'summary_large_image');
        upsertMeta('name', 'twitter:title', title);
        upsertMeta('name', 'twitter:description', description);

        const canonicalUrl = noindex ? null : getCanonicalUrl(path);
        upsertLink('canonical', canonicalUrl);

        if (canonicalUrl) {
            upsertMeta('property', 'og:url', canonicalUrl);
            const ogImageAbsolute = `${SITE_CONFIG.siteUrl.replace(/\/+$/, '')}${
                imagePath || SITE_CONFIG.ogImagePath
            }`;
            upsertMeta('property', 'og:image', ogImageAbsolute);
            upsertMeta('name', 'twitter:image', ogImageAbsolute);
        } else {
            document.head.querySelector('meta[property="og:url"]')?.remove();
        }

        // Verified-only Organization & WebSite JSON-LD
        const ldId = 'zenithway-jsonld';
        let scriptEl = document.getElementById(ldId);
        if (!scriptEl) {
            scriptEl = document.createElement('script');
            scriptEl.id = ldId;
            scriptEl.type = 'application/ld+json';
            document.head.appendChild(scriptEl);
        }
        scriptEl.textContent = JSON.stringify(getVerifiedStructuredData());
    }, [title, description, path, noindex, ogType, imagePath]);

    return null;
}
