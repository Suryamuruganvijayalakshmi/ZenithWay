import React, { useState } from 'react';
import { ChevronDown, CheckCircle2 } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import { PAGE_META, APPROACH_STEPS, APPROACH_FAQS } from '../data/contentData.js';
import { SITE_CONFIG } from '../data/siteConfig.js';

export default function ApproachPage() {
    const [openFaq, setOpenFaq] = useState(0);

    return (
        <>
            <SeoHead {...PAGE_META.approach} />

            <section className="zw-page-hero">
                <div className="zw-container">
                    <Breadcrumb current="Our Approach" />
                    <div className="zw-page-hero__content">
                        <span className="zw-eyebrow">Our Approach</span>
                        <h1 className="zw-h1">
                            Methodical steps, transparent progress.
                        </h1>
                        <p className="zw-lead">
                            {SITE_CONFIG.name} organizes every project around four clear stages—helping teams stay aligned from initial conversation through long-term care.
                        </p>
                    </div>
                </div>
            </section>

            <section className="zw-section" aria-labelledby="steps-heading">
                <div className="zw-container">
                    <div className="zw-split">
                        <div className="zw-split__body">
                            <span className="zw-eyebrow">Delivery Lifecycle</span>
                            <h2 id="steps-heading" className="zw-h2">
                                Four structured stages from start to handover.
                            </h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '8px' }}>
                                {APPROACH_STEPS.map((item) => (
                                    <div
                                        key={item.step}
                                        style={{
                                            display: 'flex',
                                            gap: '16px',
                                            alignItems: 'flex-start',
                                            padding: '18px 20px',
                                            borderRadius: '14px',
                                            border: '1px solid var(--zw-border)',
                                            background: '#FFFFFF',
                                        }}
                                    >
                                        <span className="zw-step-number">{item.step}</span>
                                        <div>
                                            <h3 className="zw-h3" style={{ fontSize: '1.08rem', marginBottom: '4px' }}>
                                                {item.title}
                                            </h3>
                                            <p style={{ fontSize: '0.93rem', color: 'var(--zw-muted)' }}>
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="zw-split__media">
                            <img
                                src="/images/zenithway-approach-precision.svg"
                                alt="Orderly four-tile planning visual representing discovery, planning, execution, and refinement"
                                width="800"
                                height="600"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Baseline Quality Standards */}
            <section className="zw-section zw-section--mist" aria-labelledby="standards-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">Baseline Standards</span>
                        <h2 id="standards-heading" className="zw-h2">
                            Quality built into the experience.
                        </h2>
                        <p className="zw-lead">
                            These web experience standards are implemented directly across this website today (no external certifications claimed).
                        </p>
                    </div>

                    <div className="zw-grid-3">
                        <article className="zw-card zw-card--static zw-card--accent-teal">
                            <h3 className="zw-h3">Responsive Layout</h3>
                            <p style={{ color: 'var(--zw-muted)', fontSize: '0.94rem' }}>
                                Fluid grids, balanced spacing, and touch-friendly controls tested for mobile, tablet, and desktop viewports.
                            </p>
                        </article>
                        <article className="zw-card zw-card--static zw-card--accent-blue">
                            <h3 className="zw-h3">Accessibility Support</h3>
                            <p style={{ color: 'var(--zw-muted)', fontSize: '0.94rem' }}>
                                Semantic landmarks, keyboard focus indicators, skip links, accessible color contrast, and reduced-motion support.
                            </p>
                        </article>
                        <article className="zw-card zw-card--static zw-card--accent-gold">
                            <h3 className="zw-h3">Performance &amp; SEO Hygiene</h3>
                            <p style={{ color: 'var(--zw-muted)', fontSize: '0.94rem' }}>
                                Lightweight vector graphics, explicit image dimensions, unique page metadata, clean URLs, and zero bloat scripts.
                            </p>
                        </article>
                    </div>

                    <ul className="zw-check-list" style={{ marginTop: '28px', maxWidth: '680px' }}>
                        <li>
                            <CheckCircle2 size={17} aria-hidden="true" />
                            <span>Unique title tag, meta description, and single H1 heading per page.</span>
                        </li>
                        <li>
                            <CheckCircle2 size={17} aria-hidden="true" />
                            <span>Verified-only structured data so search engines receive accurate information.</span>
                        </li>
                        <li>
                            <CheckCircle2 size={17} aria-hidden="true" />
                            <span>Clean 301 redirect rules mapped from legacy URLs with no redirect chains.</span>
                        </li>
                    </ul>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="zw-section" aria-labelledby="faq-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">Questions</span>
                        <h2 id="faq-heading" className="zw-h2">Frequently asked questions</h2>
                    </div>

                    <div className="zw-faq-list">
                        {APPROACH_FAQS.map((faq, idx) => {
                            const isOpen = openFaq === idx;
                            return (
                                <div key={faq.question} className="zw-faq-item">
                                    <button
                                        type="button"
                                        className="zw-faq-trigger"
                                        aria-expanded={isOpen}
                                        aria-controls={`faq-panel-${idx}`}
                                        id={`faq-trigger-${idx}`}
                                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                                    >
                                        <span>{faq.question}</span>
                                        <ChevronDown
                                            size={18}
                                            aria-hidden="true"
                                            style={{
                                                flexShrink: 0,
                                                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                                transition: 'transform 0.2s ease',
                                            }}
                                        />
                                    </button>
                                    <div
                                        id={`faq-panel-${idx}`}
                                        role="region"
                                        aria-labelledby={`faq-trigger-${idx}`}
                                        className="zw-faq-panel"
                                        hidden={!isOpen}
                                    >
                                        <p>{faq.answer}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <CtaBanner />
        </>
    );
}
