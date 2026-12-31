import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, ShieldCheck, CheckCircle2, Mail, Loader2, ArrowRight } from 'lucide-react';
import { NFC_PACK_OPTIONS } from '../data/products.js';
import { SITE_CONFIG } from '../data/siteConfig.js';
import { initiateRazorpayCheckout } from '../lib/razorpayCheckout.js';
import { sanitizeInput, isValidEmail, isValidName } from '../lib/formSecurity.js';
import { SOFT } from './MotionPrimitives.jsx';

export default function BuyCardModal({ isOpen, onClose, initialPackId = 'single' }) {
    const initialPack = NFC_PACK_OPTIONS.find((p) => p.id === initialPackId) || NFC_PACK_OPTIONS[0];
    const [selectedPack, setSelectedPack] = useState(initialPack);
    const [nameOnCard, setNameOnCard] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [pincode, setPincode] = useState('');

    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [receipt, setReceipt] = useState(null);

    // Keep selected pack in sync when opened from Duo / Team buttons on ProductDetailPage
    useEffect(() => {
        if (!isOpen) return;
        const nextPack = NFC_PACK_OPTIONS.find((p) => p.id === initialPackId) || NFC_PACK_OPTIONS[0];
        setSelectedPack(nextPack);
        setErrorMsg('');
    }, [isOpen, initialPackId]);

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e) => {
            if (e.key === 'Escape' && !loading) onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isOpen, loading, onClose]);

    const handlePay = async (e) => {
        e.preventDefault();
        setErrorMsg('');

        const cleanName = sanitizeInput(nameOnCard);
        const cleanEmail = sanitizeInput(email);
        const cleanPhone = phone.replace(/[^0-9]/g, '');
        const cleanAddress = sanitizeInput(address);
        const cleanPin = pincode.replace(/[^0-9]/g, '');

        if (!isValidName(cleanName)) {
            setErrorMsg('Please enter the name to print on your card (2–100 characters).');
            return;
        }
        if (!isValidEmail(cleanEmail)) {
            setErrorMsg('Please enter a valid email address for your receipt.');
            return;
        }
        if (cleanPhone.length < 10) {
            setErrorMsg('Please enter a valid 10-digit mobile number for dispatch.');
            return;
        }
        if (cleanAddress.length < 5) {
            setErrorMsg('Please enter your complete delivery address.');
            return;
        }
        if (cleanPin.length !== 6) {
            setErrorMsg('Please enter a valid 6-digit postal pincode.');
            return;
        }

        setLoading(true);
        try {
            await initiateRazorpayCheckout({
                packId: selectedPack.id,
                description: `ZenithWay Technologies NFC Smart Card (${selectedPack.label})`,
                customer: {
                    name: cleanName,
                    email: cleanEmail,
                    phone: cleanPhone,
                    address: cleanAddress,
                    pincode: cleanPin,
                },
                onSuccess: (res) => {
                    setLoading(false);
                    setReceipt({
                        ...res,
                        nameOnCard: cleanName,
                        email: cleanEmail,
                        phone: cleanPhone,
                        address: cleanAddress,
                        pincode: cleanPin,
                    });
                },
                onFailure: (err) => {
                    setLoading(false);
                    setErrorMsg(err.message || 'Payment could not be completed. Please try again.');
                },
                onDismiss: () => {
                    setLoading(false);
                },
            });
        } catch (err) {
            setLoading(false);
            setErrorMsg(
                err.message || 'Unable to connect to the payment gateway right now.'
            );
        }
    };

    const orderMailto = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
        `NFC Smart Card Order (${selectedPack.label} — ₹${selectedPack.price})`
    )}&body=${encodeURIComponent(
        `Hello ${SITE_CONFIG.name},\n\nI would like to order:\nPack: ${selectedPack.label} (${selectedPack.qty} card(s)) — ₹${selectedPack.price}\nName on card: ${nameOnCard || '-'}\nEmail: ${email || '-'}\nPhone: ${phone || '-'}\nDelivery address: ${address || '-'}\nPincode: ${pincode || '-'}`
    )}`;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="zw-modal-backdrop"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="zw-checkout-title"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={(e) => {
                        if (e.target === e.currentTarget && !loading) onClose();
                    }}
                >
                    <motion.div
                        className="zw-modal-panel"
                        initial={{ opacity: 0, y: 24, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 18, scale: 0.97 }}
                        transition={SOFT}
                    >
                        <div className="zw-modal-header">
                            <div>
                                <span className="zw-eyebrow" style={{ marginBottom: '4px' }}>
                                    {SITE_CONFIG.name} · Checkout
                                </span>
                                <h2 id="zw-checkout-title" className="zw-h3" style={{ fontSize: '1.45rem' }}>
                                    {receipt ? 'Order Confirmed' : 'Order NFC Smart Card'}
                                </h2>
                            </div>
                            <button
                                type="button"
                                className="zw-mobile-toggle"
                                style={{ display: 'inline-flex' }}
                                onClick={onClose}
                                aria-label="Close checkout"
                                disabled={loading}
                            >
                                <X size={18} aria-hidden="true" />
                            </button>
                        </div>

                        {receipt ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                                <div className="zw-alert zw-alert--success" style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                    <CheckCircle2 size={20} aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
                                    <div>
                                        <strong>Payment verified by Razorpay.</strong>
                                        <p style={{ marginTop: '4px', fontSize: '0.9rem' }}>
                                            Thank you, {receipt.nameOnCard}. Your {receipt.packLabel} order of ₹{receipt.amount} is confirmed.
                                        </p>
                                    </div>
                                </div>
                                <div className="zw-card zw-card--static" style={{ fontSize: '0.9rem', lineHeight: 1.8 }}>
                                    <div><strong>Payment ID:</strong> {receipt.paymentId}</div>
                                    <div><strong>Order ID:</strong> {receipt.orderId}</div>
                                    <div><strong>Email:</strong> {receipt.email}</div>
                                    <div><strong>Phone:</strong> {receipt.phone}</div>
                                    <div><strong>Delivery:</strong> {receipt.address}, {receipt.pincode}</div>
                                </div>
                                <p style={{ fontSize: '0.86rem', color: 'var(--zw-muted)' }}>
                                    Questions? Call <a href="tel:9715915555">9715915555</a> / <a href="tel:9842253267">9842253267</a> or email{' '}
                                    <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a>.
                                </p>
                                <button type="button" className="zw-btn zw-btn--primary" onClick={onClose}>
                                    Done
                                </button>
                            </div>
                        ) : (
                            <form className="zw-form" onSubmit={handlePay} noValidate>
                                {/* Pack selector */}
                                <div>
                                    <span className="zw-label" style={{ display: 'block', marginBottom: '10px' }}>
                                        Select Pack
                                    </span>
                                    <div className="zw-pack-grid">
                                        {NFC_PACK_OPTIONS.map((pack) => {
                                            const active = selectedPack.id === pack.id;
                                            return (
                                                <button
                                                    key={pack.id}
                                                    type="button"
                                                    className={`zw-pack-card ${active ? 'is-selected' : ''}`}
                                                    aria-pressed={active}
                                                    onClick={() => setSelectedPack(pack)}
                                                >
                                                    <span className="zw-pack-badge">{pack.badge}</span>
                                                    <strong style={{ fontSize: '0.98rem' }}>{pack.label}</strong>
                                                    <span style={{ fontSize: '0.82rem', opacity: 0.72 }}>
                                                        {pack.qty} {pack.qty === 1 ? 'card' : 'cards'}
                                                    </span>
                                                    <div style={{ marginTop: '6px' }}>
                                                        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700 }}>
                                                            ₹{pack.price}
                                                        </span>{' '}
                                                        <span style={{ fontSize: '0.8rem', textDecoration: 'line-through', opacity: 0.55 }}>
                                                            ₹{pack.originalPrice}
                                                        </span>
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className="zw-field">
                                    <label className="zw-label" htmlFor="chk-name">Name on Card *</label>
                                    <input id="chk-name" className="zw-input" type="text" autoComplete="name" value={nameOnCard} onChange={(e) => setNameOnCard(e.target.value)} required />
                                </div>

                                <div className="zw-grid-2" style={{ gap: '16px' }}>
                                    <div className="zw-field">
                                        <label className="zw-label" htmlFor="chk-email">Email *</label>
                                        <input id="chk-email" className="zw-input" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                                    </div>
                                    <div className="zw-field">
                                        <label className="zw-label" htmlFor="chk-phone">Mobile / WhatsApp *</label>
                                        <input id="chk-phone" className="zw-input" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                                    </div>
                                </div>

                                <div className="zw-grid-2" style={{ gap: '16px' }}>
                                    <div className="zw-field">
                                        <label className="zw-label" htmlFor="chk-addr">Delivery Address *</label>
                                        <input id="chk-addr" className="zw-input" type="text" autoComplete="street-address" value={address} onChange={(e) => setAddress(e.target.value)} required />
                                    </div>
                                    <div className="zw-field">
                                        <label className="zw-label" htmlFor="chk-pin">Postal Pincode *</label>
                                        <input id="chk-pin" className="zw-input" type="text" maxLength={6} autoComplete="postal-code" value={pincode} onChange={(e) => setPincode(e.target.value)} required />
                                    </div>
                                </div>

                                {errorMsg && (
                                    <div className="zw-alert zw-alert--warning" role="alert">
                                        <p>{errorMsg}</p>
                                        <a href={orderMailto} className="zw-text-link" style={{ marginTop: '8px' }}>
                                            <Mail size={14} aria-hidden="true" />
                                            <span>Send order request via email instead</span>
                                        </a>
                                    </div>
                                )}

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '10px', borderTop: '1px solid var(--zw-rule)', fontSize: '0.94rem' }}>
                                    <span>Total (INR) · {selectedPack.label}</span>
                                    <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', color: 'var(--zw-ink)' }}>
                                        ₹{selectedPack.price}.00
                                    </strong>
                                </div>

                                <button type="submit" className="zw-btn zw-btn--primary" disabled={loading} style={{ width: '100%' }}>
                                    {loading ? (
                                        <>
                                            <Loader2 size={16} aria-hidden="true" className="animate-spin" />
                                            <span>Opening Razorpay…</span>
                                        </>
                                    ) : (
                                        <>
                                            <Lock size={15} aria-hidden="true" />
                                            <span>Pay ₹{selectedPack.price} with Razorpay</span>
                                            <ArrowRight size={15} aria-hidden="true" />
                                        </>
                                    )}
                                </button>

                                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', fontSize: '0.78rem', color: 'var(--zw-muted)' }}>
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                                        <ShieldCheck size={14} aria-hidden="true" style={{ color: 'var(--zw-teal-text)' }} />
                                        Secured by Razorpay · UPI · Cards · NetBanking
                                    </span>
                                    <span>Shipping confirmed on order</span>
                                </div>
                            </form>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
