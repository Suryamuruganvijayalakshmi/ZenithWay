import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    Terminal,
    Cpu,
    Cloud,
    Radio,
    Activity,
    Rocket,
    Satellite,
    ShoppingBag,
    ChevronDown,
} from 'lucide-react';
import ErrandHeroSection from '@/components/originkit/hero-86';
import SeoHead from '../components/SeoHead.jsx';
import Navbar from '../components/Navbar.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import BuyCardModal from '../components/BuyCardModal.jsx';
import { AmbientOrbitRing, KineticHeading, KineticRule, ParallaxFrame, SOFT, SpotlightCard, StudioReveal } from '../components/MotionPrimitives.jsx';
import { SITE_CONFIG } from '../data/siteConfig.js';
import {
    PAGE_META,
    DISCIPLINES,
    CAPABILITIES,
    RESEARCH_PROJECTS,
    APPROACH_STEPS,
    PHILOSOPHY_PILLARS,
    APPROACH_FAQS,
} from '../data/contentData.js';
import { PRODUCTS_DATA } from '../data/products.js';

const CAP_ICONS = {
    software: Terminal,
    ai: Cpu,
    cloud: Cloud,
    iot: Radio,
    data: Activity,
    product: Rocket,
};

const ACCENT_HEX = {
    teal: '#13A89E',
    blue: '#2464C8',
    gold: '#F0B84B',
    navy: '#18324D',
};

export default function HomePage() {
    const [activeStep, setActiveStep] = useState(0);
    const [openFaq, setOpenFaq] = useState(0);
    const [checkoutOpen, setCheckoutOpen] = useState(false);

    return (
        <>
            <SeoHead {...PAGE_META.home} />

            {/* Clean full-bleed Hero-86 with ClayRobot & rolling ZENITHWAY wordmark */}
            <section aria-label="ZenithWay Technologies hero">
                <ErrandHeroSection />
            </section>

            {/* Sticky minimalist navigation directly below hero */}
            <Navbar />

            {/* Disciplines Infinite Marquee */}
            <section className="zw-marquee" aria-label="Technology disciplines">
                <div className="zw-marquee-track">
                    {DISCIPLINES.concat(DISCIPLINES).map((item, idx) => (
                        <React.Fragment key={`${item}-${idx}`}>
                            <span className="zw-marquee-item">{item}</span>
                            <span className="zw-marquee-dot" aria-hidden="true">✳</span>
                        </React.Fragment>
                    ))}
                </div>
            </section>

            {/* Concise Rebrand Notice */}
            <section className="zw-section" style={{ paddingBlock: 'clamp(44px, 6vw, 72px)' }} aria-labelledby="transition-heading">
                <div className="zw-container">
                    <StudioReveal className="zw-obsidian-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                            <span className="zw-status-pill">
                                <motion.span
                                    className="zw-pulse-dot"
                                    style={{ color: '#42C4B2' }}
                                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                                />
                                {SITE_CONFIG.domain} · Formerly {SITE_CONFIG.formerName}
                            </span>
                            <span style={{ fontSize: '0.74rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(243,241,236,0.55)' }}>
                                {SITE_CONFIG.tagline}
                            </span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px' }}>
                            <div style={{ maxWidth: '66ch' }}>
                                <h2 id="transition-heading" className="zw-h2" style={{ color: '#FFFFFF', marginBottom: '12px' }}>
                                    {SITE_CONFIG.name}, formerly {SITE_CONFIG.formerName}.
                                </h2>
                                <p style={{ color: 'rgba(243,241,236,0.78)', fontSize: '0.98rem' }}>
                                    {SITE_CONFIG.studioSummary} Contact us directly at{' '}
                                    <a href="tel:9715915555">9715915555</a>, <a href="tel:9842253267">9842253267</a>, or{' '}
                                    <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a>.
                                </p>
                            </div>
                            <Link to="/contact/" className="zw-btn zw-btn--gold">
                                <span>Start a Project</span>
                                <ArrowUpRight size={15} aria-hidden="true" />
                            </Link>
                        </div>
                    </StudioReveal>
                </div>
            </section>

            {/* 01 // Capabilities & Stack */}
            <section className="zw-section zw-section--alt" id="capabilities" aria-labelledby="capabilities-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">
                            <span className="zw-eyebrow-dot" style={{ background: '#2464C8' }} aria-hidden="true" />
                            Capabilities &amp; Journey
                        </span>
                        <KineticHeading id="capabilities-heading" text="Technology that builds what’s next." className="zw-h2" />
                        <p className="zw-lead">
                            A multidisciplinary engineering stack designed to move products from concept to deployment.
                        </p>
                    </div>

                    <div className="zw-grid-3">
                        {CAPABILITIES.map((cap, idx) => {
                            const Icon = CAP_ICONS[cap.id] || Terminal;
                            return (
                                <SpotlightCard
                                    key={cap.num}
                                    delay={idx * 0.06}
                                    className={`zw-card zw-card--accent-${cap.accent}`}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span className="zw-step-number">{cap.num} // CORE</span>
                                        <div className={`zw-icon-chip zw-icon-chip--${cap.accent}`} aria-hidden="true">
                                            <Icon size={18} />
                                        </div>
                                    </div>
                                    <h3 className="zw-h3">{cap.title}</h3>
                                    <p style={{ fontSize: '0.94rem', color: 'var(--zw-muted)' }}>{cap.desc}</p>
                                    <div className="zw-tag-row" style={{ marginTop: 'auto', paddingTop: '8px' }}>
                                        {cap.tags.map((tag) => (
                                            <span key={tag} className="zw-tag">{tag}</span>
                                        ))}
                                    </div>
                                </SpotlightCard>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 02 // Products & Platforms */}
            <section className="zw-section" id="products" aria-labelledby="products-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">
                            <span className="zw-eyebrow-dot" style={{ background: '#F0B84B' }} aria-hidden="true" />
                            Products &amp; Platforms
                        </span>
                        <KineticHeading id="products-heading" text="Built for real-world scale." className="zw-h2" />
                        <p className="zw-lead">
                            Focused {SITE_CONFIG.name} products engineered across contactless NFC digital identity, agricultural procurement intelligence, and browser-private Indian daily utilities.
                        </p>
                    </div>

                    <div className="zw-feature-stack">
                        {PRODUCTS_DATA.map((product, index) => {
                            const isReverse = index % 2 === 1;
                            return (
                                <div key={product.id}>
                                    <article className={`zw-split ${isReverse ? 'zw-split--reverse' : ''}`}>
                                        <StudioReveal className="zw-split__body">
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                                                <span className="zw-num-display" style={{ color: ACCENT_HEX[product.accent] }}>
                                                    {product.number}
                                                </span>
                                                <span className="zw-placeholder-badge">{product.family}</span>
                                            </div>
                                            <h3 className="zw-h2" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
                                                {product.name}
                                            </h3>
                                            <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: 'var(--zw-navy)' }}>
                                                {product.tagline}
                                            </p>
                                            <p style={{ color: 'var(--zw-body)', fontSize: '1rem' }}>
                                                {product.shortDescription}
                                            </p>
                                            <ul className="zw-check-list">
                                                {product.highlightedFeatures.map((feat) => (
                                                    <li key={feat}>
                                                        <CheckCircle2 size={16} aria-hidden="true" />
                                                        <span>{feat}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '10px' }}>
                                                {product.hasCheckout ? (
                                                    <button
                                                        type="button"
                                                        className="zw-btn zw-btn--primary"
                                                        onClick={() => setCheckoutOpen(true)}
                                                    >
                                                        <ShoppingBag size={15} aria-hidden="true" />
                                                        <span>Buy Card — ₹{product.startingPrice}</span>
                                                    </button>
                                                ) : product.externalUrl ? (
                                                    <a
                                                        href={product.externalUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="zw-btn zw-btn--primary"
                                                    >
                                                        <span>{product.ctaLabel}</span>
                                                        <ArrowUpRight size={15} aria-hidden="true" />
                                                    </a>
                                                ) : (
                                                    <Link to="/contact/" className="zw-btn zw-btn--primary">
                                                        <span>{product.ctaLabel}</span>
                                                        <ArrowRight size={15} aria-hidden="true" />
                                                    </Link>
                                                )}
                                                <Link to={`/products/${product.slug}/`} className="zw-btn zw-btn--secondary">
                                                    <span>View Specifications</span>
                                                    <ArrowRight size={15} aria-hidden="true" />
                                                </Link>
                                            </div>
                                        </StudioReveal>

                                        <ParallaxFrame className="zw-split__media" offset={22}>
                                            <img
                                                src={product.image}
                                                alt={product.imageAlt}
                                                width="960"
                                                height="720"
                                                loading="lazy"
                                                decoding="async"
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            />
                                        </ParallaxFrame>
                                    </article>
                                    {index < PRODUCTS_DATA.length - 1 && (
                                        <div style={{ marginTop: 'clamp(44px, 6vw, 72px)' }}>
                                            <KineticRule />
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 03 // R&D Lab */}
            <section className="zw-section zw-section--alt" id="research" aria-labelledby="research-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">
                            <span className="zw-eyebrow-dot" style={{ background: '#13A89E' }} aria-hidden="true" />
                            R&amp;D Lab
                        </span>
                        <KineticHeading id="research-heading" text="Exploring what comes next." className="zw-h2" />
                        <p className="zw-lead">
                            Our R&amp;D work explores the intersection of software engineering, artificial intelligence, IoT, edge computing, and emerging spatial technologies.
                        </p>
                    </div>

                    <div className="zw-grid-2">
                        {RESEARCH_PROJECTS.map((proj, idx) => (
                            <SpotlightCard
                                key={proj.id}
                                delay={idx * 0.08}
                                className={`zw-card zw-card--accent-${proj.accent}`}
                                style={{ padding: 0, overflow: 'hidden' }}
                            >
                                <div className="zw-rd-media">
                                    {proj.image ? (
                                        <img
                                            src={proj.image}
                                            alt={proj.imageAlt}
                                            width="960"
                                            height="540"
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    ) : proj.visual === 'ecoclamp' ? (
                                        <div className="zw-rd-graphic zw-rd-graphic--teal">
                                            <Activity size={46} aria-hidden="true" />
                                            <div>
                                                <span style={{ fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.72 }}>ESP32</span>
                                                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600 }}>TinyML Edge</div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="zw-rd-graphic zw-rd-graphic--navy">
                                            <Satellite size={44} aria-hidden="true" />
                                            <div>
                                                <span style={{ fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.72 }}>Orbital Systems</span>
                                                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600 }}>Sensor Fusion</div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div style={{ padding: '24px 28px 28px', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                                    <span className="zw-step-number">{proj.num} // {proj.domain}</span>
                                    <h3 className="zw-h3">{proj.title}</h3>
                                    <p style={{ fontSize: '0.95rem', color: 'var(--zw-muted)' }}>{proj.tagline}</p>
                                    <div className="zw-tag-row">
                                        {proj.tags.map((tag) => (
                                            <span key={tag} className="zw-tag">{tag}</span>
                                        ))}
                                    </div>
                                    <div style={{ marginTop: 'auto', paddingTop: '12px' }}>
                                        {proj.href ? (
                                            <a
                                                href={proj.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="zw-text-link"
                                            >
                                                <span>Explore Project</span>
                                                <ArrowUpRight size={15} aria-hidden="true" />
                                            </a>
                                        ) : (
                                            <Link to="/contact/" className="zw-text-link">
                                                <span>Discuss Project</span>
                                                <ArrowUpRight size={15} aria-hidden="true" />
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            </SpotlightCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* 04 // 8-Step Process Timeline */}
            <section className="zw-section" id="process" aria-labelledby="process-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">
                            <span className="zw-eyebrow-dot" style={{ background: '#18324D' }} aria-hidden="true" />
                            Our Process
                        </span>
                        <KineticHeading id="process-heading" text="From idea to deployment." className="zw-h2" />
                        <p className="zw-lead">
                            A systematic engineering process for transforming complex requirements into production-ready digital and hardware products.
                        </p>
                    </div>

                    <motion.div
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 1.05, ease: [0.65, 0, 0.25, 1] }}
                        style={{
                            height: '2px',
                            background: 'linear-gradient(90deg, #13A89E, #2464C8, #18324D, #F0B84B)',
                            transformOrigin: 'left center',
                            marginBottom: '26px',
                        }}
                    />

                    <div className="zw-grid-4">
                        {APPROACH_STEPS.map((item, idx) => {
                            const isActive = idx === activeStep;
                            return (
                                <motion.button
                                    key={item.step}
                                    type="button"
                                    onMouseEnter={() => setActiveStep(idx)}
                                    onFocus={() => setActiveStep(idx)}
                                    onClick={() => setActiveStep(idx)}
                                    aria-pressed={isActive}
                                    whileTap={{ scale: 0.98 }}
                                    className={`zw-step-card ${isActive ? 'is-active' : ''}`}
                                    style={{ position: 'relative', overflow: 'hidden' }}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="zw-active-step-bg"
                                            className="zw-step-active-bg"
                                            transition={SOFT}
                                            aria-hidden="true"
                                        />
                                    )}
                                    <span className="zw-num-display" style={{ fontSize: '1.55rem', position: 'relative', zIndex: 1 }}>{item.step}</span>
                                    <h3 className="zw-h3" style={{ position: 'relative', zIndex: 1 }}>{item.title}</h3>
                                    <p style={{ fontSize: '0.9rem', opacity: isActive ? 0.85 : 0.72, position: 'relative', zIndex: 1 }}>{item.desc}</p>
                                </motion.button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 05 // Engineering Philosophy Banner */}
            <section className="zw-section zw-section--obsidian" style={{ overflow: 'hidden' }} aria-labelledby="vision-heading">
                <AmbientOrbitRing />
                <div className="zw-container" style={{ textAlign: 'center', maxWidth: '940px', position: 'relative', zIndex: 2 }}>
                    <span className="zw-eyebrow zw-eyebrow--light" style={{ justifyContent: 'center' }}>
                        <span className="zw-eyebrow-dot" style={{ background: '#F0B84B' }} aria-hidden="true" />
                        Engineering Philosophy
                    </span>
                    <KineticHeading
                        id="vision-heading"
                        text="Technology should not just work. It should build what’s next."
                        className="zw-h2"
                    />
                    <p style={{ color: 'rgba(243,241,236,0.72)', fontSize: '1.08rem', maxWidth: '64ch', margin: '24px auto 0' }}>
                        From low-level micro-telemetry and custom firmware to real-time machine intelligence, we engineer resilient systems that turn complex technical challenges into frictionless digital experiences.
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', marginTop: '32px' }}>
                        {PHILOSOPHY_PILLARS.map((pillar) => (
                            <span
                                key={pillar}
                                style={{
                                    padding: '8px 16px',
                                    borderRadius: '999px',
                                    border: '1px solid rgba(255,255,255,0.18)',
                                    fontSize: '0.78rem',
                                    letterSpacing: '0.07em',
                                    textTransform: 'uppercase',
                                    color: '#F3F1EC',
                                }}
                            >
                                {pillar}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* 06 // FAQ */}
            <section className="zw-section" id="faq" aria-labelledby="faq-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">
                            <span className="zw-eyebrow-dot" style={{ background: '#2464C8' }} aria-hidden="true" />
                            Frequently Asked Questions
                        </span>
                        <KineticHeading id="faq-heading" text="Good to know." className="zw-h2" />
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
                                        aria-controls={`home-faq-panel-${idx}`}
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
                                                id={`home-faq-panel-${idx}`}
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

            {/* Founder & Direct Contact Strip */}
            <section className="zw-section zw-section--alt" id="founder" aria-labelledby="home-founder-heading">
                <div className="zw-container">
                    <StudioReveal
                        className="zw-card zw-card--static zw-card--accent-navy"
                        style={{
                            flexDirection: 'row',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '24px',
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
                            <div
                                aria-hidden="true"
                                style={{
                                    width: '58px',
                                    height: '58px',
                                    borderRadius: '16px',
                                    background: 'linear-gradient(135deg, #18324D 0%, #13A89E 100%)',
                                    color: '#FFFFFF',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontFamily: 'var(--font-display)',
                                    fontSize: '1.2rem',
                                    fontWeight: 700,
                                    flexShrink: 0,
                                }}
                            >
                                {SITE_CONFIG.founder.initials}
                            </div>
                            <div>
                                <span className="zw-eyebrow" style={{ marginBottom: '4px' }}>Founder</span>
                                <h2 id="home-founder-heading" className="zw-h3" style={{ fontSize: '1.45rem' }}>
                                    {SITE_CONFIG.founder.name}
                                </h2>
                                <p style={{ fontSize: '0.93rem', color: 'var(--zw-muted)', marginTop: '2px' }}>
                                    <a href="tel:9715915555">9715915555</a> · <a href="tel:9842253267">9842253267</a> ·{' '}
                                    <a href={`mailto:${SITE_CONFIG.founder.email}`}>{SITE_CONFIG.founder.email}</a>
                                </p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                            <Link to="/about/#founder" className="zw-btn zw-btn--secondary zw-btn--sm">
                                <span>About the Founder</span>
                                <ArrowRight size={14} aria-hidden="true" />
                            </Link>
                            <Link to="/contact/" className="zw-btn zw-btn--primary zw-btn--sm">
                                <span>Get in Touch</span>
                                <ArrowRight size={14} aria-hidden="true" />
                            </Link>
                        </div>
                    </StudioReveal>
                </div>
            </section>

            <CtaBanner />

            <BuyCardModal isOpen={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
        </>
    );
}
