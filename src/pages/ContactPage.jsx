import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, Send, Copy, Check, Edit3 } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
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
    const [copied, setCopied] = useState(false);

    const hasVerifiedEmail = !SITE_CONFIG.contact.email.startsWith('[');
    const hasVerifiedPhone = !SITE_CONFIG.contact.phone.startsWith('[');
    const hasVerifiedAddress = !SITE_CONFIG.contact.address.startsWith('[');
    const hasVerifiedHours = !SITE_CONFIG.contact.businessHours.startsWith('[');

    const validate = () => {
        const nextErrors = {};
        if (!isValidName(sanitizeInput(name))) {
            nextErrors.name = 'Please enter your full name (2–100 characters).';
        }
        if (!isValidEmail(sanitizeInput(email))) {
            nextErrors.email = 'Please enter a valid email address.';
        }
        if (!isValidMessage(sanitizeInput(message))) {
            nextErrors.message = 'Please share a brief message (at least 10 characters).';
        }
        if (!consent) {
            nextErrors.consent = 'Please confirm you acknowledge the Privacy Policy notice.';
        }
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
            setFeedback({
                type: 'error',
                text: 'Please review the highlighted fields before submitting.',
            });
            return;
        }

        const rate = checkRateLimit();
        if (!rate.allowed) {
            setFeedback({
                type: 'error',
                text: `Please wait ${rate.remainingSeconds} seconds before sending another message.`,
            });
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

        setSummaryText(formattedSummary);

        // If owner has configured a real backend endpoint, submit to it.
        if (SITE_CONFIG.formEndpoint) {
            setSubmitting(true);
            try {
                const res = await fetch(SITE_CONFIG.formEndpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                    body: JSON.stringify(cleanPayload),
                });
                if (!res.ok) {
                    throw new Error(`HTTP ${res.status}`);
                }
                recordSubmission();
                setFeedback({
                    type: 'success',
                    text: 'Thank you — your message has been submitted to ZenithWay Solutions.',
                });
                setName('');
                setEmail('');
                setOrganization('');
                setMessage('');
                setConsent(false);
            } catch {
                setFeedback({
                    type: 'error',
                    text: 'We could not deliver your inquiry right now. Please copy the summary below and retry once the contact endpoint is confirmed.',
                });
            } finally {
                setSubmitting(false);
            }
            return;
        }

        // Honest preview mode when no contact endpoint is configured yet
        recordSubmission();
        setFeedback({
            type: 'warning',
            text: 'Inquiry validated in preview mode: no live email endpoint is connected yet. Configure VITE_CONTACT_ENDPOINT (or verified email in src/data/siteConfig.js) to enable live submissions. You can copy your formatted inquiry below.',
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
                        <span className="zw-eyebrow">Contact</span>
                        <h1 className="zw-h1">
                            Start a conversation.
                        </h1>
                        <p className="zw-lead">
                            Share your inquiry with {SITE_CONFIG.name}. Update the editable contact placeholders in <code>src/data/siteConfig.js</code> and connect <code>VITE_CONTACT_ENDPOINT</code> before going live.
                        </p>
                    </div>
                </div>
            </section>

            <section className="zw-section" aria-labelledby="contact-form-heading">
                <div className="zw-container">
                    <div className="zw-grid-2" style={{ alignItems: 'start' }}>
                        {/* Inquiry Form */}
                        <div className="zw-card zw-card--static zw-card--accent-blue">
                            <h2 id="contact-form-heading" className="zw-h2" style={{ fontSize: '1.55rem' }}>
                                Send an inquiry
                            </h2>
                            <p style={{ color: 'var(--zw-muted)', fontSize: '0.94rem' }}>
                                Fields marked with <span aria-hidden="true">*</span><span className="sr-only">an asterisk</span> are required.
                            </p>

                            {feedback && (
                                <div
                                    role={feedback.type === 'error' ? 'alert' : 'status'}
                                    aria-live="polite"
                                    className={`zw-alert zw-alert--${feedback.type}`}
                                >
                                    {feedback.text}
                                </div>
                            )}

                            <form className="zw-form" onSubmit={handleSubmit} noValidate>
                                {/* Honeypot field hidden from assistive tech & humans */}
                                <div style={{ display: 'none' }} aria-hidden="true">
                                    <label htmlFor="zw-company-website">Leave blank</label>
                                    <input
                                        id="zw-company-website"
                                        type="text"
                                        value={honeypot}
                                        onChange={(e) => setHoneypot(e.target.value)}
                                        tabIndex={-1}
                                        autoComplete="off"
                                    />
                                </div>

                                <div className="zw-field">
                                    <label className="zw-label" htmlFor="zw-name">Full name *</label>
                                    <input
                                        id="zw-name"
                                        name="name"
                                        type="text"
                                        className="zw-input"
                                        autoComplete="name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        aria-invalid={Boolean(errors.name)}
                                        aria-describedby={errors.name ? 'zw-name-err' : undefined}
                                        required
                                    />
                                    {errors.name && <span id="zw-name-err" className="zw-field-error">{errors.name}</span>}
                                </div>

                                <div className="zw-field">
                                    <label className="zw-label" htmlFor="zw-email">Work or personal email *</label>
                                    <input
                                        id="zw-email"
                                        name="email"
                                        type="email"
                                        className="zw-input"
                                        autoComplete="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        aria-invalid={Boolean(errors.email)}
                                        aria-describedby={errors.email ? 'zw-email-err' : undefined}
                                        required
                                    />
                                    {errors.email && <span id="zw-email-err" className="zw-field-error">{errors.email}</span>}
                                </div>

                                <div className="zw-field">
                                    <label className="zw-label" htmlFor="zw-org">Organization (optional)</label>
                                    <input
                                        id="zw-org"
                                        name="organization"
                                        type="text"
                                        className="zw-input"
                                        autoComplete="organization"
                                        value={organization}
                                        onChange={(e) => setOrganization(e.target.value)}
                                    />
                                </div>

                                <div className="zw-field">
                                    <label className="zw-label" htmlFor="zw-topic">Topic</label>
                                    <select
                                        id="zw-topic"
                                        name="topic"
                                        className="zw-select"
                                        value={topic}
                                        onChange={(e) => setTopic(e.target.value)}
                                    >
                                        <option value="General Inquiry">General Inquiry</option>
                                        <option value="Solutions Information">Solutions Information</option>
                                        <option value="Partnership">Partnership</option>
                                        <option value="Accessibility Feedback">Accessibility Feedback</option>
                                    </select>
                                </div>

                                <div className="zw-field">
                                    <label className="zw-label" htmlFor="zw-message">Message *</label>
                                    <textarea
                                        id="zw-message"
                                        name="message"
                                        rows={5}
                                        className="zw-textarea"
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        aria-invalid={Boolean(errors.message)}
                                        aria-describedby={errors.message ? 'zw-message-err' : undefined}
                                        required
                                    />
                                    {errors.message && <span id="zw-message-err" className="zw-field-error">{errors.message}</span>}
                                </div>

                                <div>
                                    <label className="zw-checkbox-row" htmlFor="zw-consent">
                                        <input
                                            id="zw-consent"
                                            type="checkbox"
                                            checked={consent}
                                            onChange={(e) => setConsent(e.target.checked)}
                                            aria-invalid={Boolean(errors.consent)}
                                            aria-describedby={errors.consent ? 'zw-consent-err' : undefined}
                                        />
                                        <span>
                                            I acknowledge the{' '}
                                            <Link to="/privacy-policy">Privacy Policy</Link> draft regarding how inquiry details should be handled. *
                                        </span>
                                    </label>
                                    {errors.consent && <span id="zw-consent-err" className="zw-field-error" style={{ display: 'block', marginTop: '6px' }}>{errors.consent}</span>}
                                </div>

                                <div>
                                    <button type="submit" className="zw-btn zw-btn--primary" disabled={submitting}>
                                        <Send size={16} aria-hidden="true" />
                                        <span>{submitting ? 'Submitting…' : 'Prepare / Send Inquiry'}</span>
                                    </button>
                                </div>
                            </form>

                            {summaryText && (
                                <div style={{ marginTop: '12px', paddingTop: '16px', borderTop: '1px solid var(--zw-border)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                                        <strong style={{ fontSize: '0.88rem', color: 'var(--zw-navy)' }}>Formatted Inquiry Summary</strong>
                                        <button type="button" className="zw-btn zw-btn--secondary zw-btn--sm" onClick={handleCopy}>
                                            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                                            <span>{copied ? 'Copied' : 'Copy text'}</span>
                                        </button>
                                    </div>
                                    <pre
                                        style={{
                                            margin: 0,
                                            padding: '14px',
                                            background: 'var(--zw-mist)',
                                            borderRadius: '10px',
                                            border: '1px solid var(--zw-border)',
                                            fontSize: '0.84rem',
                                            whiteSpace: 'pre-wrap',
                                            color: 'var(--zw-ink)',
                                            fontFamily: 'inherit',
                                        }}
                                    >
                                        {summaryText}
                                    </pre>
                                </div>
                            )}
                        </div>

                        {/* Contact Details Placeholders */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div className="zw-card zw-card--static zw-card--accent-teal">
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                                    <h2 className="zw-h2" style={{ fontSize: '1.35rem' }}>Business details</h2>
                                    <span className="zw-placeholder-badge">
                                        <Edit3 size={11} aria-hidden="true" />
                                        Editable
                                    </span>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginTop: '6px' }}>
                                    <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                                        <div className="zw-icon-chip zw-icon-chip--teal" aria-hidden="true"><Mail size={19} /></div>
                                        <div>
                                            <div style={{ fontWeight: 600, color: 'var(--zw-navy)', fontSize: '0.92rem' }}>Email</div>
                                            {hasVerifiedEmail ? (
                                                <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a>
                                            ) : (
                                                <span style={{ color: 'var(--zw-muted)', fontSize: '0.93rem' }}>{SITE_CONFIG.contact.email}</span>
                                            )}
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                                        <div className="zw-icon-chip zw-icon-chip--blue" aria-hidden="true"><Phone size={19} /></div>
                                        <div>
                                            <div style={{ fontWeight: 600, color: 'var(--zw-navy)', fontSize: '0.92rem' }}>Phone</div>
                                            {hasVerifiedPhone ? (
                                                <a href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`}>{SITE_CONFIG.contact.phone}</a>
                                            ) : (
                                                <span style={{ color: 'var(--zw-muted)', fontSize: '0.93rem' }}>{SITE_CONFIG.contact.phone}</span>
                                            )}
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                                        <div className="zw-icon-chip zw-icon-chip--navy" aria-hidden="true"><MapPin size={19} /></div>
                                        <div>
                                            <div style={{ fontWeight: 600, color: 'var(--zw-navy)', fontSize: '0.92rem' }}>Office Address</div>
                                            <span style={{ color: hasVerifiedAddress ? 'var(--zw-body)' : 'var(--zw-muted)', fontSize: '0.93rem' }}>
                                                {SITE_CONFIG.contact.address}
                                            </span>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                                        <div className="zw-icon-chip zw-icon-chip--gold" aria-hidden="true"><Clock size={19} /></div>
                                        <div>
                                            <div style={{ fontWeight: 600, color: 'var(--zw-navy)', fontSize: '0.92rem' }}>Business Hours</div>
                                            <span style={{ color: hasVerifiedHours ? 'var(--zw-body)' : 'var(--zw-muted)', fontSize: '0.93rem' }}>
                                                {SITE_CONFIG.contact.businessHours}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="zw-alert zw-alert--info">
                                <strong>Owner Checklist:</strong> Update <code>siteUrl</code>, <code>contact</code>, <code>legalName</code>, and <code>socialLinks</code> inside <code>src/data/siteConfig.js</code>, then set <code>showPlaceholderNotice: false</code> once all verified business details are complete.
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
