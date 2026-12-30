/**
 * ZenithWay Solutions — Central Site Configuration
 * Formerly SignBridge · Official domain: zenithway.online
 * Canonical URL convention: trailing slash (matches Cloudflare Assets 200 OK).
 */

export const SITE_CONFIG = {
    name: 'ZenithWay Solutions',
    formerName: 'SignBridge',
    shortName: 'ZenithWay',
    tagline: 'Your path to what’s next.',
    studioSummary:
        'A modern software engineering and AI startup transforming ambitious ideas into intelligent, scalable digital products through software engineering, AI, cloud, IoT, and emerging technologies.',
    domain: 'zenithway.online',
    siteUrl: 'https://zenithway.online',
    isDomainConfigured: true,

    logoPath: '/images/zenithway-solutions-logo.svg',
    logoLightPath: '/images/zenithway-solutions-logo-light.svg',
    ogImagePath: '/images/zenithway-og-card.svg',

    // Note: confirm final legal entity, governing jurisdiction, and effective date with counsel
    legalName: 'ZenithWay Solutions',
    jurisdiction: 'Erode, Tamil Nadu, India',
    legalEffectiveDate: '2026-12-30',

    // Verified founder details (name from repository author; using confirmed business contacts only)
    founder: {
        name: 'Surya V M',
        role: 'Founder',
        initials: 'SV',
        email: 'signbridge.aiauto@gmail.com',
        phones: ['9715915555', '9842253267'],
        location: '188/2, Kokkarayanpettai, Pappalayam, Erode',
    },

    // Confirmed business contact details (verbatim — no fabricated postal code, state, or country in JSON-LD)
    contact: {
        email: 'signbridge.aiauto@gmail.com',
        phones: ['9715915555', '9842253267'],
        address: '188/2, Kokkarayanpettai, Pappalayam, Erode',
        streetAddress: '188/2, Kokkarayanpettai, Pappalayam',
        locality: 'Erode',
        serviceRegions: 'India & Remote Collaborations',
        businessHours: 'Mon – Sat · Direct Inquiry',
    },

    formEndpoint: import.meta.env?.VITE_CONTACT_ENDPOINT || '',

    // Verified existing startup profiles migrated from former site
    socialLinks: {
        instagram: 'https://www.instagram.com/sign_bridgee/',
        linkedin: 'https://www.linkedin.com/company/signbridgesurya',
        github: 'https://github.com/Suryamuruganvijayalakshmi/ZenithWay',
    },

    showRebrandBanner: false,
};

/**
 * Returns the final 200 OK canonical URL with trailing slash (matches
 * Cloudflare Workers Static Assets `html_handling: "auto-trailing-slash"`).
 */
export function getCanonicalUrl(path = '/') {
    const base = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
    const cleaned = String(path || '/').split('?')[0].split('#')[0];
    if (cleaned === '/' || cleaned === '') return `${base}/`;
    const withLeading = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
    return withLeading.endsWith('/') ? `${base}${withLeading}` : `${base}${withLeading}/`;
}

/**
 * Builds verified-only Organization & WebSite JSON-LD structured data.
 * Uses only confirmed details: omits postalCode, addressRegion, addressCountry,
 * ratings, reviews, and unverified claims.
 */
export function getVerifiedStructuredData() {
    const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

    const organization = {
        '@type': 'Organization',
        '@id': `${baseUrl}/#organization`,
        name: SITE_CONFIG.name,
        alternateName: SITE_CONFIG.formerName,
        slogan: SITE_CONFIG.tagline,
        description: SITE_CONFIG.studioSummary,
        url: `${baseUrl}/`,
        logo: `${baseUrl}${SITE_CONFIG.logoPath}`,
        email: SITE_CONFIG.contact.email,
        founder: {
            '@type': 'Person',
            name: SITE_CONFIG.founder.name,
            jobTitle: SITE_CONFIG.founder.role,
        },
        knowsAbout: [
            'Software Engineering',
            'Artificial Intelligence',
            'Machine Learning',
            'Cloud & Backend Infrastructure',
            'IoT & Embedded Systems',
            'NFC Digital Identity Cards',
            'Agricultural Procurement Intelligence',
        ],
        address: {
            '@type': 'PostalAddress',
            streetAddress: SITE_CONFIG.contact.streetAddress,
            addressLocality: SITE_CONFIG.contact.locality,
        },
        contactPoint: SITE_CONFIG.contact.phones.map((phone) => ({
            '@type': 'ContactPoint',
            telephone: phone,
            contactType: 'customer support',
        })),
        sameAs: Object.values(SITE_CONFIG.socialLinks).filter(
            (url) => typeof url === 'string' && url.startsWith('https://')
        ),
    };

    const website = {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        name: SITE_CONFIG.name,
        url: `${baseUrl}/`,
        publisher: {
            '@id': `${baseUrl}/#organization`,
        },
    };

    return {
        '@context': 'https://schema.org',
        '@graph': [organization, website],
    };
}
