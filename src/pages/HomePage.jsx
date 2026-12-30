import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, Layers, ShieldCheck, Sparkles, Edit3 } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import { SITE_CONFIG } from '../data/siteConfig.js';
import { PAGE_META, SOLUTION_SLOTS, CORE_PRINCIPLES, APPROACH_STEPS } from '../data/contentData.js';

const VISUAL_MAP = {
    architecture: {
        src: '/images/zenithway-solutions-architecture.svg',
        alt: 'Layered glass panels representing structured ZenithWay Solutions offerings',
    },
    foundation: {
        src: '/images/zenithway-global-foundation.svg',
        alt: 'Half globe paired with blue and gold architectural towers reflecting the ZenithWay Solutions emblem',
    },
    precision: {
        src: '/images/zenithway-approach-precision.svg',
        alt: 'Balanced four-tile planning layout representing methodical project execution',
    },
};

const PRINCIPLE_ICONS = {
    clarity: Compass,
    foundations: Layers,
    accessibility: ShieldCheck,
    transparency: Sparkles,
};

export default function HomePage() {
    return (
        <>
            <SeoHead {...PAGE_META.home} />

            {/* Hero — Flagship product-page cadence */}
            <section className="zw-hero" aria-labelledby="home-hero-heading">
                <div className="zw-container zw-hero__grid">
                    <div>
                        <span className="zw-hero__tagline">
                            <span className="zw-hero__tagline-dot" aria-hidden="true" />
                            {SITE_CONFIG.tagline}
                        </span>

                        <h1 id="home-hero-heading" className="zw-h1">
                            Clear direction for what your organization builds next.
                        </h1>

                        <p className="zw-lead" style={{ marginTop: '20px' }}>
                            Welcome to {SITE_CONFIG.name}. This refreshed website provides a calm, structured, accessible foundation to present your confirmed services, audience, and contact details with precision.
                        </p>

                        <div className="zw-hero__actions">
                            <Link to="/solutions" className="zw-btn zw-btn--primary">
                                <span>Explore Solutions</span>
                                <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                            <Link to="/contact" className="zw-btn zw-btn--secondary">
                                <span>Contact Us</span>
                            </Link>
                        </div>

                        <div className="zw-hero__meta">
                            <span className="zw-hero__meta-item">
                                <CheckCircle2 size={16} aria-hidden="true" style={{ color: '#0D7A73' }} />
                                Responsive &amp; keyboard accessible
                            </span>
                            <span className="zw-hero__meta-item">
                                <CheckCircle2 size={16} aria-hidden="true" style={{ color: '#0D7A73' }} />
                                Ready for verified content
                            </span>
                        </div>
                    </div>

                    <div className="zw-hero__visual">
                        <img
                            src="/images/zenithway-hero-showcase.svg"
                            alt="Architectural glass planes with a teal half-globe, blue tower, and gold accent reflecting ZenithWay Solutions branding"
                            width="960"
                            height="600"
                            fetchPriority="high"
                            decoding="async"
                        />
                    </div>
                </div>
            </section>

            {/* Core Principles Strip */}
            <section className="zw-section" aria-labelledby="principles-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">Guiding Principles</span>
                        <h2 id="principles-heading" className="zw-h2">
                            Built on clarity, structure, and honest communication.
                        </h2>
                        <p className="zw-lead">
                            Every element of this digital experience is designed to communicate clearly without noise or unsupported claims.
                        </p>
                    </div>

                    <div className="zw-grid-4">
                        {CORE_PRINCIPLES.map((item) => {
                            const Icon = PRINCIPLE_ICONS[item.id] || Compass;
                            return (
                                <article
                                    key={item.id}
                                    className={`zw-card zw-card--accent-${item.accent}`}
                                >
                                    <div className={`zw-icon-chip zw-icon-chip--${item.accent}`} aria-hidden="true">
                                        <Icon size={21} />
                                    </div>
                                    <h3 className="zw-h3">{item.title}</h3>
                                    <p style={{ fontSize: '0.94rem', color: 'var(--zw-muted)' }}>
                                        {item.description}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Featured Solutions Showcase — Editable slots */}
            <section className="zw-section zw-section--mist" aria-labelledby="solutions-preview-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">Solutions Overview</span>
                        <h2 id="solutions-preview-heading" className="zw-h2">
                            Organized around your confirmed offerings.
                        </h2>
                        <p className="zw-lead">
                            Replace the editable solution slots below in{' '}
                            <code>src/data/contentData.js</code> once {SITE_CONFIG.name} confirms each service or product line.
                        </p>
                    </div>

                    <div className="zw-feature-stack">
                        {SOLUTION_SLOTS.map((slot, index) => {
                            const visual = VISUAL_MAP[slot.visualKey];
                            const isReverse = index % 2 === 1;
                            return (
                                <article
                                    key={slot.id}
                                    className={`zw-split ${isReverse ? 'zw-split--reverse' : ''}`}
                                >
                                    <div className="zw-split__body">
                                        <div>
                                            <span className="zw-placeholder-badge">
                                                <Edit3 size={12} aria-hidden="true" />
                                                {slot.eyebrow} · {slot.index}
                                            </span>
                                        </div>
                                        <h3 className="zw-h2" style={{ fontSize: 'clamp(1.45rem, 2.5vw, 2rem)' }}>
                                            {slot.title}
                                        </h3>
                                        <p style={{ color: 'var(--zw-body)', fontSize: '1rem' }}>
                                            {slot.summary}
                                        </p>
                                        <ul className="zw-check-list">
                                            {slot.deliverables.map((deliv) => (
                                                <li key={deliv}>
                                                    <CheckCircle2 size={17} aria-hidden="true" />
                                                    <span>{deliv}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <div style={{ marginTop: '8px' }}>
                                            <Link to="/solutions" className="zw-text-link">
                                                <span>View solutions framework</span>
                                                <ArrowRight size={16} aria-hidden="true" />
                                            </Link>
                                        </div>
                                    </div>

                                    <div className="zw-split__media">
                                        <img
                                            src={visual.src}
                                            alt={visual.alt}
                                            width="800"
                                            height="600"
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Approach Band */}
            <section className="zw-section" aria-labelledby="approach-preview-heading">
                <div className="zw-container">
                    <div className="zw-section-header zw-section-header--center">
                        <span className="zw-eyebrow">How We Work</span>
                        <h2 id="approach-preview-heading" className="zw-h2">
                            A clear path from discovery to delivery.
                        </h2>
                        <p className="zw-lead">
                            Four straightforward phases keep priorities aligned, documentation accessible, and expectations grounded.
                        </p>
                    </div>

                    <div className="zw-grid-4">
                        {APPROACH_STEPS.map((item) => (
                            <article key={item.step} className="zw-card">
                                <span className="zw-step-number">Step {item.step}</span>
                                <h3 className="zw-h3">{item.title}</h3>
                                <p style={{ fontSize: '0.94rem', color: 'var(--zw-muted)' }}>
                                    {item.description}
                                </p>
                            </article>
                        ))}
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '40px' }}>
                        <Link to="/approach" className="zw-btn zw-btn--secondary">
                            <span>Explore Our Full Approach</span>
                            <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Verified Stories Placeholder Section */}
            <section className="zw-section zw-section--surface" aria-labelledby="stories-heading">
                <div className="zw-container">
                    <div className="zw-card zw-card--static zw-card--accent-gold" style={{ maxWidth: '880px', marginInline: 'auto' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                            <span className="zw-eyebrow" style={{ marginBottom: 0 }}>Client Stories &amp; Proof</span>
                            <span className="zw-placeholder-badge">
                                <Edit3 size={12} aria-hidden="true" />
                                Editable Section
                            </span>
                        </div>
                        <h2 id="stories-heading" className="zw-h2" style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)' }}>
                            Space reserved for verified testimonials and outcomes.
                        </h2>
                        <p style={{ color: 'var(--zw-body)' }}>
                            No customer quotes, logos, ratings, or performance statistics have been fabricated here. Once {SITE_CONFIG.name} approves real case studies, client testimonials, or credentials, they can be published cleanly in this section.
                        </p>
                    </div>
                </div>
            </section>

            <CtaBanner />
        </>
    );
}
