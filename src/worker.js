/**
 * Cloudflare Worker Entry Point for ZenithWay Solutions
 * Serves static assets, enforces security headers, and applies single-hop
 * 301 redirects from deprecated legacy URLs to their closest relevant pages.
 */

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

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        const cleanPath = url.pathname.replace(/\/+$/, '') || '/';

        // 1. Direct single-hop 301 redirects from legacy URLs
        if (EXACT_REDIRECTS.has(cleanPath)) {
            const destination = new URL(EXACT_REDIRECTS.get(cleanPath), url.origin);
            return Response.redirect(destination.toString(), 301);
        }

        for (const rule of PREFIX_REDIRECTS) {
            if (cleanPath.startsWith(rule.prefix)) {
                const destination = new URL(rule.target, url.origin);
                return Response.redirect(destination.toString(), 301);
            }
        }

        // 2. Serve static assets & per-route pre-rendered metadata HTML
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
