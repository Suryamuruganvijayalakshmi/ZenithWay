/**
 * ZenithWay Solutions — Central Site Configuration & Editable Placeholders
 *
 * IMPORTANT: Replace every bracketed placeholder value below with verified
 * ZenithWay Solutions business information before publishing to production.
 * No fabricated addresses, emails, phone numbers, domains, ratings, or social
 * URLs are included here. Structured data (JSON-LD) only emits verified fields.
 */

export const SITE_CONFIG = {
    // Verified from approved ZenithWay Solutions logo files
    name: 'ZenithWay Solutions',
    shortName: 'ZenithWay',
    tagline: 'Your Path to What’s Next',
    logoPath: '/images/zenithway-solutions-logo.svg',
    logoLightPath: '/images/zenithway-solutions-logo-light.svg',
    ogImagePath: '/images/zenithway-og-card.svg',

    // Domain — replace with your live production domain (no trailing slash)
    // Example: 'https://www.zenithwaysolutions.com'
    siteUrl: '[YOUR_DOMAIN_URL]',
    isDomainConfigured: false,

    // Legal & entity details (verify with owner before launch)
    legalName: '[LEGAL_ENTITY_NAME]',
    jurisdiction: '[JURISDICTION]',
    legalEffectiveDate: '[EFFECTIVE_DATE]',

    // Contact details (replace placeholders with verified contact channels)
    contact: {
        email: '[CONTACT_EMAIL]',
        phone: '[PHONE_NUMBER]',
        address: '[STREET_ADDRESS, CITY, STATE, POSTAL_CODE, COUNTRY]',
        serviceRegions: '[SERVICE_LOCATIONS]',
        businessHours: '[BUSINESS_HOURS]',
    },

    // Optional contact form endpoint (e.g. Cloudflare Worker / Formspree / custom API)
    // Set VITE_CONTACT_ENDPOINT in your environment variables to enable live form delivery.
    formEndpoint: import.meta.env?.VITE_CONTACT_ENDPOINT || '',

    // Social profiles — populate with verified URLs only (leave empty string to keep hidden/placeholder)
    socialLinks: {
        linkedin: '',
        x: '',
        instagram: '',
        github: '',
    },

    // Review / launch banner indicator (set to false once all placeholders are filled in)
    showPlaceholderNotice: true,
};

/**
 * Returns a clean canonical URL if a real domain has been configured,
 * otherwise returns null so no fake URLs are emitted to crawlers.
 */
export function getCanonicalUrl(path = '/') {
    if (!SITE_CONFIG.isDomainConfigured || !SITE_CONFIG.siteUrl.startsWith('http')) {
        return null;
    }
    const base = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return normalizedPath === '/' ? `${base}/` : `${base}${normalizedPath}`;
}

/**
 * Builds verified-only Organization & WebSite JSON-LD structured data.
 * Never fabricates addresses, phone numbers, reviews, ratings, or social links.
 */
export function getVerifiedStructuredData() {
    const org = {
        '@type': 'Organization',
        name: SITE_CONFIG.name,
        slogan: SITE_CONFIG.tagline,
    };

    const canonicalBase = getCanonicalUrl('/');
    if (canonicalBase) {
        org.url = canonicalBase;
        org.logo = `${canonicalBase.replace(/\/$/, '')}${SITE_CONFIG.logoPath}`;
    }

    if (!SITE_CONFIG.contact.email.startsWith('[')) {
        org.email = SITE_CONFIG.contact.email;
    }
    if (!SITE_CONFIG.contact.phone.startsWith('[')) {
        org.telephone = SITE_CONFIG.contact.phone;
    }

    const verifiedSocials = Object.values(SITE_CONFIG.socialLinks).filter(
        (url) => typeof url === 'string' && url.startsWith('https://')
    );
    if (verifiedSocials.length > 0) {
        org.sameAs = verifiedSocials;
    }

    const graph = [org];

    if (canonicalBase) {
        graph.push({
            '@type': 'WebSite',
            name: SITE_CONFIG.name,
            url: canonicalBase,
        });
    }

    return {
        '@context': 'https://schema.org',
        '@graph': graph,
    };
}
