import React from 'react';
import { Edit3, Globe, Building2, Sun } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import { KineticHeading, StudioReveal } from '../components/MotionPrimitives.jsx';
import { PAGE_META, CORE_PRINCIPLES } from '../data/contentData.js';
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
                            {SITE_CONFIG.name}, formerly {SITE_CONFIG.formerName}, is now online at{' '}
                            <strong>{SITE_CONFIG.domain}</strong>. Explore our brand identity, transition notice, and verified contact details below.
                        </p>
                    </div>
                </div>
            </section>

            {/* Brand Identity Split */}
            <section className="zw-section" aria-labelledby="identity-heading">
                <div className="zw-container">
                    <div className="zw-split">
                        <StudioReveal className="zw-split__body">
                            <span className="zw-eyebrow">Brand Identity</span>
                            <KineticHeading id="identity-heading" text="Globe, building, and forward path." className="zw-h2" />
                            <p style={{ color: 'var(--zw-body)' }}>
                                The {SITE_CONFIG.name} logo joins a teal half-globe with a modern blue and gold office building anchored on deep navy—expressing perspective, dependability, and momentum.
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

            {/* Rebrand Transition Obsidian Section */}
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
                            Our web identity has moved from {SITE_CONFIG.formerName} to <strong>{SITE_CONFIG.name}</strong> at{' '}
                            <strong>{SITE_CONFIG.domain}</strong>. Legacy links redirect in a single step to their closest matching pages so existing contacts reach us effortlessly.
                        </p>
                        <p style={{ color: 'rgba(243,241,236,0.78)', fontSize: '0.95rem' }}>
                            Verified phone numbers: <a href="tel:9715915555">9715915555</a>, <a href="tel:9842253267">9842253267</a> · Email:{' '}
                            <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a> · Address: {SITE_CONFIG.contact.address}
                        </p>
                    </StudioReveal>
                </div>
            </section>

            {/* Verified Details & Editable Profile Sections */}
            <section className="zw-section" aria-labelledby="profile-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">Organization Profile</span>
                        <KineticHeading id="profile-heading" text="Verified details and editable slots." className="zw-h2" />
                    </div>

                    <div className="zw-grid-2">
                        <StudioReveal className="zw-card zw-card--static zw-card--accent-gold">
                            <h3 className="zw-h3">Verified Location &amp; Contact</h3>
                            <p style={{ color: 'var(--zw-body)', fontSize: '0.96rem', lineHeight: 1.85 }}>
                                <strong>Company:</strong> {SITE_CONFIG.name}<br />
                                <strong>Address:</strong> {SITE_CONFIG.contact.address}<br />
                                <strong>Phone:</strong> <a href="tel:9715915555">9715915555</a>, <a href="tel:9842253267">9842253267</a><br />
                                <strong>Email:</strong> <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a><br />
                                <strong>Service regions:</strong> {SITE_CONFIG.contact.serviceRegions}
                            </p>
                        </StudioReveal>

                        <StudioReveal delay={0.08} className="zw-card zw-card--static zw-card--accent-teal">
                            <span className="zw-placeholder-badge" style={{ width: 'fit-content' }}>
                                <Edit3 size={11} aria-hidden="true" />
                                Editable Statement
                            </span>
                            <h3 className="zw-h3">Mission Statement</h3>
                            <p style={{ color: 'var(--zw-body)' }}>
                                [Insert ZenithWay Solutions’ confirmed mission statement describing who you serve and the value you deliver.]
                            </p>
                        </StudioReveal>

                        <StudioReveal delay={0.14} className="zw-card zw-card--static zw-card--accent-blue">
                            <span className="zw-placeholder-badge" style={{ width: 'fit-content' }}>
                                <Edit3 size={11} aria-hidden="true" />
                                Editable Statement
                            </span>
                            <h3 className="zw-h3">Company Story</h3>
                            <p style={{ color: 'var(--zw-body)' }}>
                                [Insert a brief, factual overview of how ZenithWay Solutions evolved, its core focus, and verified milestones.]
                            </p>
                        </StudioReveal>

                        <StudioReveal delay={0.2} className="zw-card zw-card--static zw-card--accent-navy">
                            <span className="zw-placeholder-badge" style={{ width: 'fit-content' }}>
                                <Edit3 size={11} aria-hidden="true" />
                                Editable Details
                            </span>
                            <h3 className="zw-h3">Leadership &amp; Team</h3>
                            <p style={{ color: 'var(--zw-body)' }}>
                                [Add verified leader names, roles, and concise biographies—or remove this section until profiles are ready.]
                            </p>
                        </StudioReveal>
                    </div>
                </div>
            </section>

            <section className="zw-section zw-section--alt" aria-labelledby="values-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">Working Values</span>
                        <KineticHeading id="values-heading" text="Principles guiding the work." className="zw-h2" />
                    </div>
                    <div className="zw-grid-4">
                        {CORE_PRINCIPLES.map((item, idx) => (
                            <StudioReveal key={item.id} delay={idx * 0.08} className={`zw-card zw-card--accent-${item.accent}`}>
                                <h3 className="zw-h3">{item.title}</h3>
                                <p style={{ fontSize: '0.94rem', color: 'var(--zw-muted)' }}>{item.description}</p>
                            </StudioReveal>
                        ))}
                    </div>
                </div>
            </section>

            <CtaBanner />
        </>
    );
}
