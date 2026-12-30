/**
 * Cloudflare Worker Entry Point for ZenithWay Solutions (zenithway.online)
 * Handles single-hop 301 redirects from legacy domains (signbridge.click) and
 * deprecated URLs directly to their canonical destination on zenithway.online.
 */

const CANONICAL_ORIGIN = 'https://zenithway.online';

const LEGACY_HOSTS = new Set([
    'signbridge.click',
    'www.signbridge.click',
    'orders.signbridge.click',
    'www.zenithway.online',
]);

const EXACT_REDIRECTS = new Map([
    ['/products', '/solutions'],
    ['/products/nfc-smart-card', '/solutions'],
    ['/products/nfc-business-card', '/solutions'],
    ['/products/nfc-portfolio-card', '/solutions'],
    ['/products/farmcargo', '/solutions'],
    ['/owner', '/'],
    ['/portal', '/'],
    ['/orders', '/'],
]);

const PREFIX_REDIRECTS = [
    { prefix: '/products/', target: '/solutions' },
    { prefix: '/owner/', target: '/' },
    { prefix: '/portal/', target: '/' },
    { prefix: '/orders/', target: '/' },
];

const SECURITY_HEADERS = {
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'Content-Security-Policy':
        "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; connect-src 'self' https:; frame-ancestors 'none'; base-uri 'self'; form-action 'self' https:;",
};

function resolveMappedPath(cleanPath, hostname) {
    if (hostname === 'orders.signbridge.click') {
        return '/';
    }
    if (EXACT_REDIRECTS.has(cleanPath)) {
        return EXACT_REDIRECTS.get(cleanPath);
    }
    for (const rule of PREFIX_REDIRECTS) {
        if (cleanPath.startsWith(rule.prefix)) {
            return rule.target;
        }
    }
    return null;
}

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        const hostname = url.hostname.toLowerCase();
        const cleanPath = url.pathname.replace(/\/+$/, '') || '/';
        const mappedPath = resolveMappedPath(cleanPath, hostname);

        // 1. Single-hop 301 redirect for legacy domains or www -> canonical origin + mapped path
        if (LEGACY_HOSTS.has(hostname)) {
            const finalPath = mappedPath || cleanPath;
            const destination = `${CANONICAL_ORIGIN}${finalPath}${mappedPath ? '' : url.search}`;
            return Response.redirect(destination, 301);
        }

        // 2. Single-hop 301 redirect for deprecated paths on the canonical domain
        if (mappedPath) {
            return Response.redirect(`${CANONICAL_ORIGIN}${mappedPath}`, 301);
        }

        // 3. Serve static assets & per-route pre-rendered metadata HTML
        if (env.ASSETS && typeof env.ASSETS.fetch === 'function') {
            let response = await env.ASSETS.fetch(request);

            // SPA fallback for client-side routes without file extensions
            if (response.status === 404 && !cleanPath.includes('.')) {
                response = await env.ASSETS.fetch(new Request(new URL('/', url.origin), request));
            }

            const headers = new Headers(response.headers);
            for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
                headers.set(key, value);
            }

            return new Response(response.body, {
                status: response.status,
                statusText: response.statusText,
                headers,
            });
        }

        return new Response('Not Found', { status: 404 });
    },
};
