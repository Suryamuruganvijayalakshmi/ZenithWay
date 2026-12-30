/**
 * ZenithWay Solutions — Central Site Configuration
 *
 * Verified business details provided by the site owner are populated below.
 * Optional fields not yet confirmed remain clearly marked as editable
 * placeholders and are excluded from structured data until verified.
 */

export const SITE_CONFIG = {
    // Verified brand identity
    name: 'ZenithWay Solutions',
    formerName: 'SignBridge',
    shortName: 'ZenithWay',
    tagline: 'Your path to what’s next.',
    domain: 'zenithway.online',
    siteUrl: 'https://zenithway.online',
    isDomainConfigured: true,

    // Approved logo & social preview assets
    logoPath: '/images/zenithway-solutions-logo.svg',
    logoLightPath: '/images/zenithway-solutions-logo-light.svg',
    ogImagePath: '/images/zenithway-og-card.svg',

    // Legal placeholders (confirm with owner/counsel before publishing final policies)
    legalName: 'ZenithWay Solutions',
    jurisdiction: '[JURISDICTION]',
    legalEffectiveDate: '[EFFECTIVE_DATE]',

    // Confirmed business contact details (verbatim)
    contact: {
        email: 'signbridge.aiauto@gmail.com',
        phones: ['9715915555', '9842253267'],
        address: '188/2, Kokkarayanpettai, Pappalayam, Erode',
        streetAddress: '188/2, Kokkarayanpettai, Pappalayam',
        locality: 'Erode',
        serviceRegions: '[SERVICE_LOCATIONS]',
        businessHours: '[BUSINESS_HOURS]',
    },

    // Optional contact form endpoint (set VITE_CONTACT_ENDPOINT to enable direct API delivery)
    formEndpoint: import.meta.env?.VITE_CONTACT_ENDPOINT || '',

    // Social profiles — populate with verified https:// URLs only
    socialLinks: {
        linkedin: '',
        x: '',
        instagram: '',
        github: '',
    },

    // Brief transition announcement for existing SignBridge visitors
    showRebrandBanner: true,
};

/**
 * Returns the canonical URL for a given route on https://zenithway.online.
 */
export function getCanonicalUrl(path = '/') {
    const base = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return normalizedPath === '/' ? `${base}/` : `${base}${normalizedPath}`;
}

/**
 * Builds verified-only Organization & WebSite JSON-LD structured data.
 * Uses only confirmed business details; omits unverified fields, ratings, and reviews.
 */
export function getVerifiedStructuredData() {
    const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

    const organization = {
        '@type': 'Organization',
        '@id': `${baseUrl}/#organization`,
        name: SITE_CONFIG.name,
        slogan: SITE_CONFIG.tagline,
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
    };

    const verifiedSocials = Object.values(SITE_CONFIG.socialLinks).filter(
        (url) => typeof url === 'string' && url.startsWith('https://')
    );
    if (verifiedSocials.length > 0) {
        organization.sameAs = verifiedSocials;
    }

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
