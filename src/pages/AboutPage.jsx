import React from 'react';
import { Globe, Building2, Sun } from 'lucide-react';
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
                            <KineticHeading id="identity-heading" text="Globe, building, and forward path." className="zw-h2" />
                            <p style={{ color: 'var(--zw-body)' }}>
                                Our approved emblem joins a teal half-globe with a rising blue and gold office building anchored on deep navy—expressing global perspective, solid engineering structure, and forward momentum.
                            </p>
                            <div className="zw-grid-3" style={{ gap: '14px', marginTop: '8px' }}>
                                <div className="zw-card zw-card--static" style={{ padding: '18px' }}>
                                    <div className="zw-icon-chip zw-icon-chip--teal" aria-hidden="true"><Globe size={17} /></div>
                                    <h3 className="zw-h3" style={{ fontSize: '1rem' }}>Teal</h3>
                                    <p style={{ fontSize: '0.84rem', color: 'var(--zw-muted)' }}>Perspective &amp; clarity</p>
                                </div>
                                <div className="zw-card zw-card--static" style={{ padding: '18px' }}>
                                    <div className="zw-icon-chip zw-icon-chip--blue" aria-hidden="true"><Building2 size={17} /></div>
                                    <h3 className="zw-h3" style={{ fontSize: '1rem' }}>Blue &amp; Navy</h3>
                                    <p style={{ fontSize: '0.84rem', color: 'var(--zw-muted)' }}>Structure &amp; depth</p>
                                </div>
                                <div className="zw-card zw-card--static" style={{ padding: '18px' }}>
                                    <div className="zw-icon-chip zw-icon-chip--gold" aria-hidden="true"><Sun size={17} /></div>
                                    <h3 className="zw-h3" style={{ fontSize: '1rem' }}>Gold</h3>
                                    <p style={{ fontSize: '0.84rem', color: 'var(--zw-muted)' }}>Forward energy</p>
                                </div>
                            </div>
                        </StudioReveal>

                        <StudioReveal className="zw-split__media" delay={0.1}>
                            <img
                                src="/images/zenithway-global-foundation.svg"
                                alt="Teal half-globe beside rising blue and gold office building anchored on navy"
                                width="800"
                                height="600"
                                loading="lazy"
                                decoding="async"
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

            <section className="zw-section">
                <div className="zw-container">
                    <div className="zw-grid-2">
                        <StudioReveal className="zw-card zw-card--static zw-card--accent-teal">
                            <h2 className="zw-h3">What We Build</h2>
                            <p style={{ color: 'var(--zw-body)' }}>
                                {SITE_CONFIG.studioSummary}
                            </p>
                            <div className="zw-tag-row">
                                {PHILOSOPHY_PILLARS.map((pillar) => (
                                    <span key={pillar} className="zw-tag">{pillar}</span>
                                ))}
                            </div>
                        </StudioReveal>

                        <StudioReveal delay={0.08} className="zw-card zw-card--static zw-card--accent-gold">
                            <h2 className="zw-h3">Studio Details</h2>
                            <p style={{ color: 'var(--zw-body)', fontSize: '0.96rem', lineHeight: 1.85 }}>
                                <strong>Company:</strong> {SITE_CONFIG.name}<br />
                                <strong>Address:</strong> {SITE_CONFIG.contact.address}<br />
                                <strong>Phone:</strong> <a href="tel:9715915555">9715915555</a>, <a href="tel:9842253267">9842253267</a><br />
                                <strong>Email:</strong> <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a><br />
                                <strong>Website:</strong> <a href={SITE_CONFIG.siteUrl}>{SITE_CONFIG.domain}</a>
                            </p>
                        </StudioReveal>
                    </div>
                </div>
            </section>

            <CtaBanner />
        </>
    );
}
