import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, CheckCircle2 } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import { KineticHeading, SOFT, StudioReveal } from '../components/MotionPrimitives.jsx';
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
                        <span className="zw-eyebrow">
                            <span className="zw-eyebrow-dot" style={{ background: '#F0B84B' }} aria-hidden="true" />
                            Our Approach
                        </span>
                        <KineticHeading as="h1" text="Methodical steps. Visible progress." className="zw-h1" />
                        <p className="zw-lead">
                            {SITE_CONFIG.name} organizes work into four straightforward phases so priorities stay aligned from initial call to handover.
                        </p>
                    </div>
                </div>
            </section>

            <section className="zw-section" aria-labelledby="steps-heading">
                <div className="zw-container">
                    <div className="zw-split">
                        <StudioReveal className="zw-split__body">
                            <span className="zw-eyebrow">Delivery Lifecycle</span>
                            <KineticHeading id="steps-heading" text="Four structured stages." className="zw-h2" />
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '8px' }}>
                                {APPROACH_STEPS.map((item) => (
                                    <div key={item.step} className="zw-card zw-card--static" style={{ flexDirection: 'row', alignItems: 'flex-start', gap: '18px', padding: '20px 22px' }}>
                                        <span className="zw-num-display" style={{ fontSize: '1.5rem' }}>{item.step}</span>
                                        <div>
                                            <h3 className="zw-h3" style={{ marginBottom: '4px' }}>{item.title}</h3>
                                            <p style={{ fontSize: '0.94rem', color: 'var(--zw-muted)' }}>{item.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </StudioReveal>

                        <StudioReveal className="zw-split__media" delay={0.1}>
                            <img
                                src="/images/zenithway-approach-precision.svg"
                                alt="Orderly four-tile planning visual representing discovery, planning, execution, and refinement"
                                width="800"
                                height="600"
                                loading="lazy"
                                decoding="async"
                            />
                        </StudioReveal>
                    </div>
                </div>
            </section>

            <section className="zw-section zw-section--alt" aria-labelledby="standards-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">Baseline Standards</span>
                        <KineticHeading id="standards-heading" text="Quality built in." className="zw-h2" />
                    </div>
                    <div className="zw-grid-3">
                        <StudioReveal className="zw-card zw-card--static zw-card--accent-teal">
                            <h3 className="zw-h3">Responsive Layout</h3>
                            <p style={{ color: 'var(--zw-muted)', fontSize: '0.94rem' }}>
                                Fluid grids and touch-friendly controls built for mobile, tablet, and desktop viewports.
                            </p>
                        </StudioReveal>
                        <StudioReveal delay={0.08} className="zw-card zw-card--static zw-card--accent-blue">
                            <h3 className="zw-h3">Accessibility Support</h3>
                            <p style={{ color: 'var(--zw-muted)', fontSize: '0.94rem' }}>
                                Semantic landmarks, keyboard focus indicators, skip links, strong contrast, and reduced-motion support.
                            </p>
                        </StudioReveal>
                        <StudioReveal delay={0.16} className="zw-card zw-card--static zw-card--accent-gold">
                            <h3 className="zw-h3">Performance &amp; SEO</h3>
                            <p style={{ color: 'var(--zw-muted)', fontSize: '0.94rem' }}>
                                Local Funnel Display &amp; Geist fonts, unique page metadata, verified JSON-LD, and clean 301 redirects.
                            </p>
                        </StudioReveal>
                    </div>
                    <ul className="zw-check-list" style={{ marginTop: '28px', maxWidth: '680px' }}>
                        <li><CheckCircle2 size={17} aria-hidden="true" /><span>Unique title tag, meta description, canonical URL, and single H1 per page.</span></li>
                        <li><CheckCircle2 size={17} aria-hidden="true" /><span>Single-hop 301 redirects from signbridge.click to zenithway.online.</span></li>
                    </ul>
                </div>
            </section>

            <section className="zw-section" aria-labelledby="faq-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">Questions</span>
                        <KineticHeading id="faq-heading" text="Frequently asked." className="zw-h2" />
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
                                            size={19}
                                            aria-hidden="true"
                                            style={{
                                                flexShrink: 0,
                                                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                                transition: 'transform 0.25s ease',
                                            }}
                                        />
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                id={`faq-panel-${idx}`}
                                                role="region"
                                                aria-labelledby={`faq-trigger-${idx}`}
                                                className="zw-faq-panel"
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={SOFT}
                                                style={{ overflow: 'hidden' }}
                                            >
                                                <p>{faq.answer}</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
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
