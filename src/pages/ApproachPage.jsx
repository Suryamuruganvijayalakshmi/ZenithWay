import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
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
                    <Breadcrumb current="Our Process" />
                    <div className="zw-page-hero__content">
                        <span className="zw-eyebrow">
                            <span className="zw-eyebrow-dot" style={{ background: '#F0B84B' }} aria-hidden="true" />
                            Our Process
                        </span>
                        <KineticHeading as="h1" text="From idea to deployment." className="zw-h1" />
                        <p className="zw-lead">
                            {SITE_CONFIG.name} follows a systematic 8-step engineering process to turn complex requirements into production-ready digital and hardware products.
                        </p>
                    </div>
                </div>
            </section>

            <section className="zw-section" aria-labelledby="steps-heading">
                <div className="zw-container">
                    <div className="zw-grid-4">
                        {APPROACH_STEPS.map((item, idx) => (
                            <StudioReveal key={item.step} delay={idx * 0.05} className="zw-card">
                                <span className="zw-num-display" style={{ fontSize: '1.5rem' }}>{item.step}</span>
                                <h2 className="zw-h3">{item.title}</h2>
                                <p style={{ fontSize: '0.92rem', color: 'var(--zw-muted)' }}>{item.desc}</p>
                            </StudioReveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="zw-section zw-section--alt" aria-labelledby="faq-heading">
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
