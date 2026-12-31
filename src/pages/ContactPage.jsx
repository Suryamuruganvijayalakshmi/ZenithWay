import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, Send, Copy, Check, Globe } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import { KineticHeading, SOFT, StudioReveal } from '../components/MotionPrimitives.jsx';
import { PAGE_META } from '../data/contentData.js';
import { SITE_CONFIG } from '../data/siteConfig.js';
import {
    sanitizeInput,
    isValidName,
    isValidEmail,
    isValidMessage,
    checkRateLimit,
    recordSubmission,
} from '../lib/formSecurity.js';

export default function ContactPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [organization, setOrganization] = useState('');
    const [topic, setTopic] = useState('General Inquiry');
    const [message, setMessage] = useState('');
    const [consent, setConsent] = useState(false);
    const [honeypot, setHoneypot] = useState('');

    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [feedback, setFeedback] = useState(null);
    const [summaryText, setSummaryText] = useState('');
    const [mailtoUrl, setMailtoUrl] = useState('');
    const [copied, setCopied] = useState(false);

    const hasVerifiedHours = !SITE_CONFIG.contact.businessHours.startsWith('[');

    const validate = () => {
        const nextErrors = {};
        if (!isValidName(sanitizeInput(name))) nextErrors.name = 'Please enter your full name (2–100 characters).';
        if (!isValidEmail(sanitizeInput(email))) nextErrors.email = 'Please enter a valid email address.';
        if (!isValidMessage(sanitizeInput(message))) nextErrors.message = 'Please share a brief message (at least 10 characters).';
        if (!consent) nextErrors.consent = 'Please confirm you acknowledge the Privacy Policy notice.';
        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFeedback(null);

        if (honeypot) {
            setFeedback({ type: 'success', text: 'Thank you. Your inquiry has been noted.' });
            return;
        }

        if (!validate()) {
            setFeedback({ type: 'error', text: 'Please review the highlighted fields before submitting.' });
            return;
        }

        const rate = checkRateLimit();
        if (!rate.allowed) {
            setFeedback({ type: 'error', text: `Please wait ${rate.remainingSeconds} seconds before sending another message.` });
            return;
        }

        const cleanPayload = {
            name: sanitizeInput(name),
            email: sanitizeInput(email),
            organization: sanitizeInput(organization),
            topic: sanitizeInput(topic),
            message: sanitizeInput(message),
        };

        const formattedSummary = [
            `To: ${SITE_CONFIG.name}`,
            `Name: ${cleanPayload.name}`,
            `Email: ${cleanPayload.email}`,
            cleanPayload.organization ? `Organization: ${cleanPayload.organization}` : null,
            `Topic: ${cleanPayload.topic}`,
            `Message:\n${cleanPayload.message}`,
        ]
            .filter(Boolean)
            .join('\n');

        const generatedMailto = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
            `${SITE_CONFIG.name} Inquiry: ${cleanPayload.topic} — ${cleanPayload.name}`
        )}&body=${encodeURIComponent(formattedSummary)}`;

        setSummaryText(formattedSummary);
        setMailtoUrl(generatedMailto);

        if (SITE_CONFIG.formEndpoint) {
            setSubmitting(true);
            try {
                const res = await fetch(SITE_CONFIG.formEndpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                    body: JSON.stringify(cleanPayload),
                });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                recordSubmission();
                setFeedback({ type: 'success', text: 'Thank you — your message has been submitted to ZenithWay Technologies.' });
                setName('');
                setEmail('');
                setOrganization('');
                setMessage('');
                setConsent(false);
            } catch {
                setFeedback({
                    type: 'error',
                    text: `We could not submit online right now. Please use the direct email button below to reach ${SITE_CONFIG.contact.email}, or call 9715915555 / 9842253267.`,
                });
            } finally {
                setSubmitting(false);
            }
            return;
        }

        recordSubmission();
        setFeedback({
            type: 'info',
            text: `Your inquiry is ready. Click “Open in Email App” below to send directly to ${SITE_CONFIG.contact.email}, or copy the summary text.`,
        });
    };

    const handleCopy = async () => {
        if (!summaryText) return;
        try {
            await navigator.clipboard.writeText(summaryText);
            setCopied(true);
            setTimeout(() => setCopied(false), 2200);
        } catch {
            setCopied(false);
        }
    };

    return (
        <>
            <SeoHead {...PAGE_META.contact} />

            <section className="zw-page-hero">
                <div className="zw-container">
                    <Breadcrumb current="Contact" />
                    <div className="zw-page-hero__content">
                        <span className="zw-eyebrow">
                            <span className="zw-eyebrow-dot" style={{ background: '#0066CC' }} aria-hidden="true" />
                            Contact
                        </span>
                        <KineticHeading as="h1" text="Start a conversation." className="zw-h1" />
                        <p className="zw-lead">
                            Reach {SITE_CONFIG.name} directly by phone, email, or in person in Erode—or prepare your inquiry below.
                        </p>
                    </div>
                </div>
            </section>

            <section className="zw-section" aria-labelledby="contact-form-heading">
                <div className="zw-container">
                    <div className="zw-grid-2" style={{ alignItems: 'start' }}>
                        <StudioReveal className="zw-card zw-card--static zw-card--accent-blue">
                            <h2 id="contact-form-heading" className="zw-h2" style={{ fontSize: '1.85rem' }}>
                                Send an inquiry
                            </h2>
                            <p style={{ color: 'var(--zw-muted)', fontSize: '0.92rem' }}>
                                Fields marked with <span aria-hidden="true">*</span><span className="sr-only">an asterisk</span> are required.
                            </p>

                            {feedback && (
                                <div role={feedback.type === 'error' ? 'alert' : 'status'} aria-live="polite" className={`zw-alert zw-alert--${feedback.type}`}>
                                    {feedback.text}
                                </div>
                            )}

                            <form className="zw-form" onSubmit={handleSubmit} noValidate>
                                <div style={{ display: 'none' }} aria-hidden="true">
                                    <label htmlFor="zw-company-website">Leave blank</label>
                                    <input id="zw-company-website" type="text" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" />
                                </div>

                                <div className="zw-field">
                                    <label className="zw-label" htmlFor="zw-name">Full name *</label>
                                    <input id="zw-name" name="name" type="text" className="zw-input" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'zw-name-err' : undefined} required />
                                    {errors.name && <span id="zw-name-err" className="zw-field-error">{errors.name}</span>}
                                </div>

                                <div className="zw-field">
                                    <label className="zw-label" htmlFor="zw-email">Email *</label>
                                    <input id="zw-email" name="email" type="email" className="zw-input" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'zw-email-err' : undefined} required />
                                    {errors.email && <span id="zw-email-err" className="zw-field-error">{errors.email}</span>}
                                </div>

                                <div className="zw-field">
                                    <label className="zw-label" htmlFor="zw-org">Organization (optional)</label>
                                    <input id="zw-org" name="organization" type="text" className="zw-input" autoComplete="organization" value={organization} onChange={(e) => setOrganization(e.target.value)} />
                                </div>

                                <div className="zw-field">
                                    <label className="zw-label" htmlFor="zw-topic">Topic</label>
                                    <select id="zw-topic" name="topic" className="zw-select" value={topic} onChange={(e) => setTopic(e.target.value)}>
                                        <option value="General Inquiry">General Inquiry</option>
                                        <option value="NFC Smart Card Order">NFC Smart Card Order</option>
                                        <option value="FarmCargo Demo">FarmCargo Demo</option>
                                        <option value="Solutions Information">Solutions Information</option>
                                        <option value="Partnership">Partnership</option>
                                        <option value="Accessibility Feedback">Accessibility Feedback</option>
                                    </select>
                                </div>

                                <div className="zw-field">
                                    <label className="zw-label" htmlFor="zw-message">Message *</label>
                                    <textarea id="zw-message" name="message" rows={4} className="zw-textarea" value={message} onChange={(e) => setMessage(e.target.value)} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'zw-message-err' : undefined} required />
                                    {errors.message && <span id="zw-message-err" className="zw-field-error">{errors.message}</span>}
                                </div>

                                <div>
                                    <label className="zw-checkbox-row" htmlFor="zw-consent">
                                        <input id="zw-consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'zw-consent-err' : undefined} />
                                        <span>I acknowledge the <Link to="/privacy-policy/">Privacy Policy</Link> notice regarding how inquiry details are handled. *</span>
                                    </label>
                                    {errors.consent && <span id="zw-consent-err" className="zw-field-error" style={{ display: 'block', marginTop: '6px' }}>{errors.consent}</span>}
                                </div>

                                <div>
                                    <motion.button type="submit" className="zw-btn zw-btn--primary" disabled={submitting} whileTap={{ scale: 0.96 }} transition={SOFT}>
                                        <Send size={15} aria-hidden="true" />
                                        <span>{submitting ? 'Sending…' : SITE_CONFIG.formEndpoint ? 'Send Inquiry' : 'Prepare Inquiry'}</span>
                                    </motion.button>
                                </div>
                            </form>

                            {summaryText && (
                                <div style={{ marginTop: '14px', paddingTop: '16px', borderTop: '1px solid var(--zw-rule)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '10px' }}>
                                        <strong style={{ fontSize: '0.84rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Prepared Inquiry</strong>
                                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                            <a href={mailtoUrl} className="zw-btn zw-btn--primary zw-btn--sm">
                                                <Mail size={14} aria-hidden="true" />
                                                <span>Open in Email App</span>
                                            </a>
                                            <button type="button" className="zw-btn zw-btn--secondary zw-btn--sm" onClick={handleCopy}>
                                                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                                                <span>{copied ? 'Copied' : 'Copy text'}</span>
                                            </button>
                                        </div>
                                    </div>
                                    <pre style={{ margin: 0, padding: '14px', background: 'rgba(255,255,255,0.55)', borderRadius: '10px', border: '1px solid var(--zw-rule)', fontSize: '0.84rem', whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>
                                        {summaryText}
                                    </pre>
                                </div>
                            )}
                        </StudioReveal>

                        <StudioReveal delay={0.1} className="zw-obsidian-card">
                            <span className="zw-status-pill">
                                <span className="zw-pulse-dot" style={{ color: '#38BDF8' }} aria-hidden="true" />
                                Verified Business Contact
                            </span>
                            <h2 className="zw-h2" style={{ fontSize: '1.7rem' }}>Direct lines</h2>

                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '14px',
                                    padding: '14px 16px',
                                    borderRadius: '14px',
                                    background: 'rgba(255,255,255,0.06)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                }}
                            >
                                <div
                                    aria-hidden="true"
                                    style={{
                                        width: '44px',
                                        height: '44px',
                                        borderRadius: '12px',
                                        background: 'linear-gradient(135deg, #0066CC 0%, #38BDF8 100%)',
                                        color: '#FFFFFF',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontFamily: 'var(--font-display)',
                                        fontWeight: 700,
                                        fontSize: '0.95rem',
                                        flexShrink: 0,
                                    }}
                                >
                                    {SITE_CONFIG.founder.initials}
                                </div>
                                <div>
                                    <div style={{ color: '#FFFFFF', fontWeight: 600, fontSize: '1rem' }}>
                                        {SITE_CONFIG.founder.name}
                                    </div>
                                    <div style={{ color: '#38BDF8', fontSize: '0.74rem', letterSpacing: '0.09em', textTransform: 'uppercase' }}>
                                        {SITE_CONFIG.founder.role} · {SITE_CONFIG.name}
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '6px' }}>
                                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                                    <div className="zw-icon-chip zw-icon-chip--teal" aria-hidden="true"><Phone size={17} /></div>
                                    <div>
                                        <div style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(243,241,236,0.5)' }}>Phone</div>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '4px' }}>
                                            {SITE_CONFIG.contact.phones.map((phone) => (
                                                <a key={phone} href={`tel:${phone}`} style={{ color: '#FFFFFF', fontSize: '1.05rem', fontWeight: 500 }}>{phone}</a>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                                    <div className="zw-icon-chip zw-icon-chip--blue" aria-hidden="true"><Mail size={17} /></div>
                                    <div>
                                        <div style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(243,241,236,0.5)' }}>Email</div>
                                        <a href={`mailto:${SITE_CONFIG.contact.email}`} style={{ color: '#FFFFFF', fontSize: '1rem', fontWeight: 500 }}>{SITE_CONFIG.contact.email}</a>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                                    <div className="zw-icon-chip zw-icon-chip--gold" aria-hidden="true"><MapPin size={17} /></div>
                                    <div>
                                        <div style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(243,241,236,0.5)' }}>Address</div>
                                        <span style={{ color: 'rgba(243,241,236,0.9)', fontSize: '0.96rem' }}>{SITE_CONFIG.contact.address}</span>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                                    <div className="zw-icon-chip zw-icon-chip--navy" aria-hidden="true"><Globe size={17} /></div>
                                    <div>
                                        <div style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(243,241,236,0.5)' }}>Website</div>
                                        <a href={SITE_CONFIG.siteUrl}>{SITE_CONFIG.domain}</a>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                                    <div className="zw-icon-chip" style={{ background: 'rgba(255,255,255,0.1)', color: '#F4F7FB' }} aria-hidden="true"><Clock size={17} /></div>
                                    <div>
                                        <div style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(243,241,236,0.5)' }}>Business Hours</div>
                                        <span style={{ color: hasVerifiedHours ? '#FFFFFF' : 'rgba(243,241,236,0.65)', fontSize: '0.94rem' }}>{SITE_CONFIG.contact.businessHours}</span>
                                    </div>
                                </div>
                            </div>
                        </StudioReveal>
                    </div>
                </div>
            </section>
        </>
    );
}
