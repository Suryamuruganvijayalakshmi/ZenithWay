/**
 * ZenithWay Solutions — Central Site Configuration
 * Formerly SignBridge · Official domain: zenithway.online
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

    legalName: 'ZenithWay Solutions',
    jurisdiction: 'Erode, Tamil Nadu, India',
    legalEffectiveDate: '2026-12-30',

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

    // Verified existing startup social accounts migrated from former site
    socialLinks: {
        instagram: 'https://www.instagram.com/sign_bridgee/',
        linkedin: 'https://www.linkedin.com/company/signbridgesurya',
    },

    showRebrandBanner: false,
};

export function getCanonicalUrl(path = '/') {
    const base = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return normalizedPath === '/' ? `${base}/` : `${base}${normalizedPath}`;
}

export function getVerifiedStructuredData() {
    const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

    const organization = {
        '@type': 'Organization',
        '@id': `${baseUrl}/#organization`,
        name: SITE_CONFIG.name,
        slogan: SITE_CONFIG.tagline,
        description: SITE_CONFIG.studioSummary,
        url: `${baseUrl}/`,
        logo: `${baseUrl}${SITE_CONFIG.logoPath}`,
        email: SITE_CONFIG.contact.email,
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
