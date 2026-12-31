/**
 * Cloudflare Worker Entry Point for ZenithWay Technologies (zenithway.online)
 *
 * - Single-hop 301 redirects from legacy domains (signbridge.click) and
 *   deprecated URLs directly to their canonical destination on zenithway.online.
 * - Secure Razorpay API endpoints (/api/create-order, /api/verify-payment)
 *   reading RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET strictly from Worker env
 *   secrets (never hardcoded in source code).
 */

const CANONICAL_ORIGIN = 'https://zenithway.online';

const LEGACY_HOSTS = new Set([
    'signbridge.click',
    'www.signbridge.click',
    'orders.signbridge.click',
    'www.zenithway.online',
]);

// Authoritative server-side catalog prices (paise) — prevents client tampering
const AUTHORITATIVE_PACKS = Object.freeze({
    single: { label: 'Single Card', qty: 1, amountPaise: 19900 },
    duo: { label: 'Duo Pack', qty: 2, amountPaise: 34900 },
    team: { label: 'Team Pack', qty: 3, amountPaise: 49900 },
});

const EXACT_REDIRECTS = new Map([
    ['/products/nfc-business-card', '/products/nfc-smart-card/'],
    ['/products/nfc-portfolio-card', '/products/nfc-smart-card/'],
    ['/owner', '/'],
    ['/portal', '/'],
    ['/orders', '/'],
]);

const PREFIX_REDIRECTS = [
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
        "default-src 'self'; script-src 'self' https://checkout.razorpay.com https://*.razorpay.com; frame-src 'self' https://checkout.razorpay.com https://api.razorpay.com https://*.razorpay.com https://*.rzp.io; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https: https://*.razorpay.com; connect-src 'self' https: https://api.razorpay.com https://*.razorpay.com https://lumberjack.razorpay.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self' https:;",
};

function jsonResponse(payload, status = 200) {
    return new Response(JSON.stringify(payload), {
        status,
        headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
        },
    });
}

function timingSafeHexEqual(a, b) {
    if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) {
        diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return diff === 0;
}

function resolveMappedPath(cleanPath, hostname) {
    if (hostname === 'orders.signbridge.click') return '/';
    if (EXACT_REDIRECTS.has(cleanPath)) return EXACT_REDIRECTS.get(cleanPath);
    for (const rule of PREFIX_REDIRECTS) {
        if (cleanPath.startsWith(rule.prefix)) return rule.target;
    }
    return null;
}

async function handleCreateOrder(request, env) {
    const keyId = env.RAZORPAY_KEY_ID;
    const keySecret = env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
        return jsonResponse(
            {
                error: 'Razorpay payment gateway is not configured on this deployment yet. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET as Cloudflare Worker secrets to enable live checkout.',
                code: 'GATEWAY_NOT_CONFIGURED',
            },
            503
        );
    }

    try {
        const body = await request.json().catch(() => ({}));
        const pack = AUTHORITATIVE_PACKS[body.pack_id];
        if (!pack) {
            return jsonResponse({ error: 'Invalid product pack selected.' }, 400);
        }

        const safeNotes = {
            product: 'ZenithWay Technologies NFC Smart Card',
            package: pack.label,
            quantity: String(pack.qty),
            name_on_card: String(body.notes?.name_on_card || '').slice(0, 120),
            customer_phone: String(body.notes?.customer_phone || '').slice(0, 20),
            shipping_address: String(body.notes?.shipping_address || '').slice(0, 240),
            pincode: String(body.notes?.pincode || '').slice(0, 12),
        };

        const auth = btoa(`${keyId}:${keySecret}`);
        const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
            method: 'POST',
            headers: {
                Authorization: `Basic ${auth}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                amount: pack.amountPaise,
                currency: 'INR',
                receipt: `zw_${Date.now()}`,
                notes: safeNotes,
            }),
        });

        const data = await rzpRes.json().catch(() => ({}));
        if (!rzpRes.ok || !data.id) {
            return jsonResponse(
                { error: data.error?.description || 'Failed to create Razorpay order.' },
                rzpRes.status || 502
            );
        }

        return jsonResponse({
            order_id: data.id,
            amount: data.amount,
            currency: data.currency,
            key_id: keyId,
            pack_label: pack.label,
        });
    } catch {
        return jsonResponse({ error: 'Unable to process order request.' }, 500);
    }
}

async function handleVerifyPayment(request, env) {
    const keySecret = env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
        return jsonResponse(
            {
                success: false,
                error: 'Razorpay payment verification secret is not configured on this deployment.',
            },
            503
        );
    }

    try {
        const body = await request.json().catch(() => ({}));
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return jsonResponse(
                { success: false, error: 'Missing required payment verification parameters.' },
                400
            );
        }

        const encoder = new TextEncoder();
        const cryptoKey = await crypto.subtle.importKey(
            'raw',
            encoder.encode(keySecret),
            { name: 'HMAC', hash: 'SHA-256' },
            false,
            ['sign']
        );
        const signatureBuffer = await crypto.subtle.sign(
            'HMAC',
            cryptoKey,
            encoder.encode(`${razorpay_order_id}|${razorpay_payment_id}`)
        );
        const expectedHex = Array.from(new Uint8Array(signatureBuffer))
            .map((b) => b.toString(16).padStart(2, '0'))
            .join('');

        if (!timingSafeHexEqual(expectedHex, String(razorpay_signature))) {
            return jsonResponse({ success: false, error: 'Payment signature verification failed.' }, 400);
        }

        return jsonResponse({
            success: true,
            payment_id: razorpay_payment_id,
            order_id: razorpay_order_id,
        });
    } catch {
        return jsonResponse({ success: false, error: 'Payment verification error.' }, 500);
    }
}

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        const hostname = url.hostname.toLowerCase();
        const cleanPath = url.pathname.replace(/\/+$/, '') || '/';

        // 1. Payment API endpoints (no secrets exposed)
        if (cleanPath === '/api/create-order' && request.method === 'POST') {
            return handleCreateOrder(request, env);
        }
        if (cleanPath === '/api/verify-payment' && request.method === 'POST') {
            return handleVerifyPayment(request, env);
        }

        // 2. Single-hop 301 redirect for legacy domains / www -> zenithway.online
        const mappedPath = resolveMappedPath(cleanPath, hostname);
        if (LEGACY_HOSTS.has(hostname)) {
            const normalizedPath = mappedPath || (cleanPath === '/' ? '/' : `${cleanPath}/`);
            return Response.redirect(
                `${CANONICAL_ORIGIN}${normalizedPath}${mappedPath ? '' : url.search}`,
                301
            );
        }

        // 3. Single-hop 301 redirect for deprecated paths on zenithway.online
        if (mappedPath) {
            return Response.redirect(`${CANONICAL_ORIGIN}${mappedPath}`, 301);
        }

        // 4. Static assets & per-route pre-rendered HTML
        if (env.ASSETS && typeof env.ASSETS.fetch === 'function') {
            let response = await env.ASSETS.fetch(request);

            if (response.status === 404 && !cleanPath.startsWith('/api/') && !cleanPath.includes('.')) {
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
