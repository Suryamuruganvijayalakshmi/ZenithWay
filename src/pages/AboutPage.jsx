
import React from 'react';
import { Globe, Building2, Sun, Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import { KineticHeading, StudioReveal } from '../components/MotionPrimitives.jsx';
import { PAGE_META, PHILOSOPHY_PILLARS } from '../data/contentData.js';
import { SITE_CONFIG } from '../data/siteConfig.js';

export default function AboutPage() {
    return (
        <>
            <SeoHead {...PAGE_META.about} />

            <section className="zw-page-hero">
                <div className="zw-container">
                    <Breadcrumb current="About Us" />
                    <div className="zw-page-hero__content">
                        <span className="zw-eyebrow">
                            <span className="zw-eyebrow-dot" aria-hidden="true" />
                            About {SITE_CONFIG.name}
                        </span>
                        <KineticHeading as="h1" text={SITE_CONFIG.tagline} className="zw-h1" />
                        <p className="zw-lead">
                            {SITE_CONFIG.name}, formerly {SITE_CONFIG.formerName}, is a software engineering, AI, cloud, and IoT startup based in Erode — now online at{' '}
                            <strong>{SITE_CONFIG.domain}</strong>.
                        </p>
                    </div>
                </div>
            </section>

            <section className="zw-section" aria-labelledby="identity-heading">
                <div className="zw-container">
                    <div className="zw-split">
                        <StudioReveal className="zw-split__body">
                            <span className="zw-eyebrow">Brand Identity</span>
                            <KineticHeading id="identity-heading" text="Globe, Z mark, and rising star." className="zw-h2" />
                            <p style={{ color: 'var(--zw-body)' }}>
                                The {SITE_CONFIG.name} logo pairs a global wireframe arc with a bold angular Z in deep navy and electric blue, crossed by an amber upward swoosh leading to a four-point star—expressing precision, ambition, and forward motion.
                            </p>
                            <div className="zw-grid-3" style={{ gap: '14px', marginTop: '8px' }}>
                                <div className="zw-card zw-card--static" style={{ padding: '18px' }}>
                                    <div className="zw-icon-chip zw-icon-chip--navy" aria-hidden="true"><Globe size={17} /></div>
                                    <h3 className="zw-h3" style={{ fontSize: '1rem' }}>Deep Navy</h3>
                                    <p style={{ fontSize: '0.84rem', color: 'var(--zw-muted)' }}>Engineering depth</p>
                                </div>
                                <div className="zw-card zw-card--static" style={{ padding: '18px' }}>
                                    <div className="zw-icon-chip zw-icon-chip--blue" aria-hidden="true"><Building2 size={17} /></div>
                                    <h3 className="zw-h3" style={{ fontSize: '1rem' }}>Azure Blue</h3>
                                    <p style={{ fontSize: '0.84rem', color: 'var(--zw-muted)' }}>Connected innovation</p>
                                </div>
                                <div className="zw-card zw-card--static" style={{ padding: '18px' }}>
                                    <div className="zw-icon-chip zw-icon-chip--gold" aria-hidden="true"><Sun size={17} /></div>
                                    <h3 className="zw-h3" style={{ fontSize: '1rem' }}>Amber Gold</h3>
                                    <p style={{ fontSize: '0.84rem', color: 'var(--zw-muted)' }}>Momentum &amp; clarity</p>
                                </div>
                            </div>
                        </StudioReveal>

                        <StudioReveal className="zw-split__media" delay={0.1} style={{ background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
                            <img
                                src={SITE_CONFIG.logoPath}
                                alt="ZenithWay Technologies official logo featuring a globe, angular Z mark, amber swoosh, and star"
                                width="512"
                                height="512"
                                loading="lazy"
                                decoding="async"
                                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                            />
                        </StudioReveal>
                    </div>
                </div>
            </section>

            <section id="rebrand" className="zw-section zw-section--alt" aria-labelledby="rebrand-heading">
                <div className="zw-container">
                    <StudioReveal className="zw-obsidian-card" style={{ maxWidth: '940px' }}>
                        <span className="zw-status-pill">
                            <span className="zw-pulse-dot" style={{ color: '#F0B84B' }} aria-hidden="true" />
                            Transition Notice
                        </span>
                        <h2 id="rebrand-heading" className="zw-h2">
                            {SITE_CONFIG.name}, formerly {SITE_CONFIG.formerName}.
                        </h2>
                        <p style={{ color: 'rgba(243,241,236,0.78)' }}>
                            Our startup has transitioned from {SITE_CONFIG.formerName} to <strong>{SITE_CONFIG.name}</strong> at{' '}
                            <strong>{SITE_CONFIG.domain}</strong>. All products, R&amp;D initiatives, phone numbers, email, and our Erode office remain the same.
                        </p>
                        <p style={{ color: 'rgba(243,241,236,0.78)', fontSize: '0.95rem' }}>
                            Phone: <a href="tel:9715915555">9715915555</a>, <a href="tel:9842253267">9842253267</a> · Email:{' '}
                            <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a> · Address: {SITE_CONFIG.contact.address}
                        </p>
                    </StudioReveal>
                </div>
            </section>

            {/* Founder & Direct Contact */}
            <section id="founder" className="zw-section" aria-labelledby="founder-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">
                            <span className="zw-eyebrow-dot" aria-hidden="true" />
                            Leadership
                        </span>
                        <KineticHeading id="founder-heading" text="Founder & direct contact." className="zw-h2" />
                    </div>

                    <div className="zw-grid-2" style={{ alignItems: 'stretch' }}>
                        <StudioReveal className="zw-card zw-card--static zw-card--accent-navy">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                                <div
                                    aria-hidden="true"
                                    style={{
                                        width: '64px',
                                        height: '64px',
                                        borderRadius: '18px',
                                        background: 'linear-gradient(135deg, #18324D 0%, #13A89E 100%)',
                                        color: '#FFFFFF',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontFamily: 'var(--font-display)',
                                        fontSize: '1.35rem',
                                        fontWeight: 700,
                                        letterSpacing: '-0.02em',
                                        flexShrink: 0,
                                    }}
                                >
                                    {SITE_CONFIG.founder.initials}
                                </div>
                                <div>
                                    <h3 className="zw-h3" style={{ fontSize: '1.5rem' }}>{SITE_CONFIG.founder.name}</h3>
                                    <p style={{ fontSize: '0.84rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--zw-teal-text)', marginTop: '4px' }}>
                                        {SITE_CONFIG.founder.role} · {SITE_CONFIG.name}
                                    </p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px', paddingTop: '18px', borderTop: '1px solid var(--zw-rule)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.96rem' }}>
                                    <Phone size={16} aria-hidden="true" style={{ color: 'var(--zw-navy)', flexShrink: 0 }} />
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                        {SITE_CONFIG.founder.phones.map((phone) => (
                                            <a key={phone} href={`tel:${phone}`} style={{ fontWeight: 500 }}>{phone}</a>
                                        ))}
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.96rem' }}>
                                    <Mail size={16} aria-hidden="true" style={{ color: 'var(--zw-navy)', flexShrink: 0 }} />
                                    <a href={`mailto:${SITE_CONFIG.founder.email}`} style={{ fontWeight: 500 }}>{SITE_CONFIG.founder.email}</a>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem', color: 'var(--zw-body)' }}>
                                    <MapPin size={16} aria-hidden="true" style={{ color: 'var(--zw-navy)', flexShrink: 0, marginTop: '4px' }} />
                                    <span>{SITE_CONFIG.founder.location}</span>
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: 'auto', paddingTop: '14px' }}>
                                <a href={SITE_CONFIG.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="zw-btn zw-btn--primary zw-btn--sm">
                                    <span>LinkedIn</span>
                                    <ArrowUpRight size={14} aria-hidden="true" />
                                </a>
                                <a href={SITE_CONFIG.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="zw-btn zw-btn--secondary zw-btn--sm">
                                    <span>Instagram</span>
                                    <ArrowUpRight size={14} aria-hidden="true" />
                                </a>
                            </div>
                        </StudioReveal>

                        <StudioReveal delay={0.08} className="zw-card zw-card--static zw-card--accent-teal">
                            <h3 className="zw-h3">What We Build</h3>
                            <p style={{ color: 'var(--zw-body)' }}>
                                {SITE_CONFIG.studioSummary}
                            </p>
                            <div className="zw-tag-row" style={{ marginTop: '8px' }}>
                                {PHILOSOPHY_PILLARS.map((pillar) => (
                                    <span key={pillar} className="zw-tag">{pillar}</span>
                                ))}
                            </div>
                        </StudioReveal>
                    </div>
                </div>
            </section>

            <CtaBanner />
        </>
    );
}
