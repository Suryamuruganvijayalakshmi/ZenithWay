import React from 'react';
import { Edit3, Globe, Building2, Sun } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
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
                        <span className="zw-eyebrow">About {SITE_CONFIG.name}</span>
                        <h1 className="zw-h1">
                            {SITE_CONFIG.tagline}.
                        </h1>
                        <p className="zw-lead">
                            This page introduces {SITE_CONFIG.name}, our approved visual identity, and clearly marked placeholders for confirmed company history, leadership, and location details.
                        </p>
                    </div>
                </div>
            </section>

            {/* Brand Identity Split */}
            <section className="zw-section" aria-labelledby="identity-heading">
                <div className="zw-container">
                    <div className="zw-split">
                        <div className="zw-split__body">
                            <span className="zw-eyebrow">Brand Identity</span>
                            <h2 id="identity-heading" className="zw-h2">
                                Inspired by our approved emblem.
                            </h2>
                            <p style={{ color: 'var(--zw-body)' }}>
                                The {SITE_CONFIG.name} logo pairs a teal half-globe with a rising blue and gold office silhouette anchored on a deep navy baseline—expressing perspective, structure, and clear forward direction.
                            </p>
                            <div className="zw-grid-3" style={{ gap: '16px', marginTop: '8px' }}>
                                <div className="zw-card zw-card--static" style={{ padding: '18px' }}>
                                    <div className="zw-icon-chip zw-icon-chip--teal" aria-hidden="true">
                                        <Globe size={18} />
                                    </div>
                                    <h3 className="zw-h3" style={{ fontSize: '1rem' }}>Teal</h3>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--zw-muted)' }}>Broad perspective &amp; clarity</p>
                                </div>
                                <div className="zw-card zw-card--static" style={{ padding: '18px' }}>
                                    <div className="zw-icon-chip zw-icon-chip--blue" aria-hidden="true">
                                        <Building2 size={18} />
                                    </div>
                                    <h3 className="zw-h3" style={{ fontSize: '1rem' }}>Blue &amp; Navy</h3>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--zw-muted)' }}>Dependable structure</p>
                                </div>
                                <div className="zw-card zw-card--static" style={{ padding: '18px' }}>
                                    <div className="zw-icon-chip zw-icon-chip--gold" aria-hidden="true">
                                        <Sun size={18} />
                                    </div>
                                    <h3 className="zw-h3" style={{ fontSize: '1rem' }}>Gold</h3>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--zw-muted)' }}>Forward momentum</p>
                                </div>
                            </div>
                        </div>

                        <div className="zw-split__media">
                            <img
                                src="/images/zenithway-global-foundation.svg"
                                alt="Teal half-globe beside rising blue and gold architectural towers anchored on navy"
                                width="800"
                                height="600"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Editable Mission / Story / Credentials */}
            <section className="zw-section zw-section--mist" aria-labelledby="profile-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">Organization Profile</span>
                        <h2 id="profile-heading" className="zw-h2">
                            Details ready for owner confirmation.
                        </h2>
                        <p className="zw-lead">
                            Complete these sections with verified background facts before public release. No founding dates, addresses, headcount, or credentials have been assumed.
                        </p>
                    </div>

                    <div className="zw-grid-2">
                        <article className="zw-card zw-card--static zw-card--accent-teal">
                            <span className="zw-placeholder-badge" style={{ width: 'fit-content' }}>
                                <Edit3 size={11} aria-hidden="true" />
                                Editable Statement
                            </span>
                            <h3 className="zw-h3">Mission Statement</h3>
                            <p style={{ color: 'var(--zw-body)' }}>
                                [Insert ZenithWay Solutions’ confirmed mission statement describing who you serve and the value you deliver.]
                            </p>
                        </article>

                        <article className="zw-card zw-card--static zw-card--accent-blue">
                            <span className="zw-placeholder-badge" style={{ width: 'fit-content' }}>
                                <Edit3 size={11} aria-hidden="true" />
                                Editable Statement
                            </span>
                            <h3 className="zw-h3">Company Story</h3>
                            <p style={{ color: 'var(--zw-body)' }}>
                                [Insert a brief, factual overview of how ZenithWay Solutions was established, its core focus, and verified milestones.]
                            </p>
                        </article>

                        <article className="zw-card zw-card--static zw-card--accent-navy">
                            <span className="zw-placeholder-badge" style={{ width: 'fit-content' }}>
                                <Edit3 size={11} aria-hidden="true" />
                                Editable Details
                            </span>
                            <h3 className="zw-h3">Leadership &amp; Team</h3>
                            <p style={{ color: 'var(--zw-body)' }}>
                                [Add verified leader names, roles, and concise biographies—or remove this section until profiles are ready.]
                            </p>
                        </article>

                        <article className="zw-card zw-card--static zw-card--accent-gold">
                            <span className="zw-placeholder-badge" style={{ width: 'fit-content' }}>
                                <Edit3 size={11} aria-hidden="true" />
                                Editable Details
                            </span>
                            <h3 className="zw-h3">Locations &amp; Legal Entity</h3>
                            <p style={{ color: 'var(--zw-body)', fontSize: '0.94rem' }}>
                                <strong>Legal name:</strong> {SITE_CONFIG.legalName}<br />
                                <strong>Office address:</strong> {SITE_CONFIG.contact.address}<br />
                                <strong>Service regions:</strong> {SITE_CONFIG.contact.serviceRegions}
                            </p>
                        </article>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="zw-section" aria-labelledby="values-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">Working Values</span>
                        <h2 id="values-heading" className="zw-h2">Principles that guide our work.</h2>
                    </div>

                    <div className="zw-grid-4">
                        {CORE_PRINCIPLES.map((item) => (
                            <article key={item.id} className={`zw-card zw-card--accent-${item.accent}`}>
                                <h3 className="zw-h3">{item.title}</h3>
                                <p style={{ fontSize: '0.94rem', color: 'var(--zw-muted)' }}>{item.description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <CtaBanner />
        </>
    );
}
