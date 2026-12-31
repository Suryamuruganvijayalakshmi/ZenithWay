/**
 * ZenithWay Technologies — Razorpay Standard Web Checkout Integration
 *
 * Security notes:
 * - Never embeds any Razorpay key ID or secret in client code.
 * - Order creation sends ONLY the server-validated `pack_id` (not an arbitrary
 *   client-chosen price), and the Cloudflare Worker reads RAZORPAY_KEY_ID and
 *   RAZORPAY_KEY_SECRET exclusively from runtime environment secrets.
 * - Signature verification runs server-side via Web Crypto HMAC-SHA256.
 */

export function loadRazorpayScript() {
    return new Promise((resolve) => {
        if (typeof window !== 'undefined' && window.Razorpay) {
            resolve(true);
            return;
        }

        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;
        script.onload = () => resolve(Boolean(window.Razorpay));
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
}

export async function initiateRazorpayCheckout({
    packId,
    description = 'ZenithWay Technologies NFC Smart Card',
    customer = {},
    onSuccess,
    onFailure,
    onDismiss,
}) {
    // 1. Create verified server-side order (server enforces authoritative INR price)
    const orderRes = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            pack_id: packId,
            notes: {
                name_on_card: customer.name || '',
                customer_phone: customer.phone || '',
                shipping_address: customer.address || '',
                pincode: customer.pincode || '',
            },
        }),
    });

    const orderData = await orderRes.json().catch(() => ({}));
    if (!orderRes.ok) {
        throw new Error(
            orderData.error ||
                `Unable to initialize payment gateway (HTTP ${orderRes.status}).`
        );
    }

    if (!orderData.order_id || !orderData.key_id) {
        throw new Error(
            'Payment gateway configuration incomplete: order_id or key_id was not returned.'
        );
    }

    // 2. Load official Razorpay checkout SDK
    const loaded = await loadRazorpayScript();
    if (!loaded || !window.Razorpay) {
        throw new Error(
            'Razorpay checkout script could not be loaded. Check your connection or disable ad-blockers for zenithway.online.'
        );
    }

    // 3. Open Razorpay Checkout Modal & verify HMAC signature on backend
    return new Promise((resolve, reject) => {
        const options = {
            key: orderData.key_id,
            amount: orderData.amount,
            currency: orderData.currency || 'INR',
            name: 'ZenithWay Technologies',
            description,
            image: '/favicon.svg',
            order_id: orderData.order_id,
            prefill: {
                name: customer.name || '',
                email: customer.email || '',
                contact: customer.phone || '',
            },
            theme: {
                color: '#18324D',
            },
            modal: {
                ondismiss: () => {
                    onDismiss?.();
                    resolve({ status: 'dismissed' });
                },
            },
            handler: async (response) => {
                try {
                    const verifyRes = await fetch('/api/verify-payment', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        }),
                    });

                    const verifyData = await verifyRes.json().catch(() => ({}));
                    if (!verifyRes.ok || !verifyData.success) {
                        const err = new Error(verifyData.error || 'Payment signature verification failed.');
                        onFailure?.(err);
                        reject(err);
                        return;
                    }

                    const result = {
                        status: 'success',
                        paymentId: response.razorpay_payment_id,
                        orderId: response.razorpay_order_id,
                        packLabel: orderData.pack_label,
                        amount: orderData.amount / 100,
                        currency: orderData.currency || 'INR',
                    };
                    onSuccess?.(result);
                    resolve(result);
                } catch (err) {
                    onFailure?.(err);
                    reject(err);
                }
            },
        };

        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', (resp) => {
            const err = new Error(
                resp?.error?.description || resp?.error?.reason || 'Payment failed.'
            );
            onFailure?.(err);
            reject(err);
        });
        rzp.open();
    });
}
