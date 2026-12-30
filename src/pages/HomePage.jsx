import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, Layers, ShieldCheck, Sparkles, Edit3 } from 'lucide-react';
import ErrandHeroSection from '@/components/originkit/hero-86';
import ClayRobot from '@/components/originkit/ui/hero-86/clay-robot';
import SeoHead from '../components/SeoHead.jsx';
import Navbar from '../components/Navbar.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import { KineticHeading, KineticRule, SOFT, StudioReveal } from '../components/MotionPrimitives.jsx';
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

const ACCENT_HEX = {
    teal: '#13A89E',
    blue: '#2464C8',
    gold: '#F0B84B',
    navy: '#18324D',
};

export default function HomePage() {
    const [robotHop, setRobotHop] = useState(0);
    const [robotWave, setRobotWave] = useState(0);

    return (
        <>
            <SeoHead {...PAGE_META.home} />

            {/* Exact Originkit hero-86 "Errand Hero" section, untouched */}
            <section aria-label="Interactive hero experience with robot">
                <ErrandHeroSection />
            </section>

            {/* Sticky minimalist ZenithWay navigation directly below the full-bleed hero */}
            <Navbar />

            {/* Brand Transition Obsidian Panel */}
            <section className="zw-section" aria-labelledby="transition-heading">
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
                                Brand Transition · {SITE_CONFIG.domain}
                            </span>
                            <span style={{ fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(243,241,236,0.5)' }}>
                                {SITE_CONFIG.tagline}
                            </span>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px' }}>
                            <div style={{ maxWidth: '64ch' }}>
                                <h2 id="transition-heading" className="zw-h2" style={{ color: '#FFFFFF', marginBottom: '12px' }}>
                                    {SITE_CONFIG.name}, formerly {SITE_CONFIG.formerName}.
                                </h2>
                                <p style={{ color: 'rgba(243,241,236,0.72)', fontSize: '1rem' }}>
                                    Our official web presence has moved to <strong>{SITE_CONFIG.domain}</strong> with a refreshed motion-led studio design. Call{' '}
                                    <a href="tel:9715915555">9715915555</a> or <a href="tel:9842253267">9842253267</a>, email{' '}
                                    <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a>, or visit {SITE_CONFIG.contact.address}.
                                </p>
                            </div>

                            <motion.div whileTap={{ scale: 0.96 }} transition={SOFT}>
                                <Link to="/about#rebrand" className="zw-btn zw-btn--gold">
                                    <span>About the Update</span>
                                    <ArrowRight size={15} aria-hidden="true" />
                                </Link>
                            </motion.div>
                        </div>
                    </StudioReveal>
                </div>
            </section>

            {/* Interactive Robot Companion Showcase (reuses exact CLI ClayRobot) */}
            <section className="zw-section zw-section--alt" aria-labelledby="companion-heading">
                <div className="zw-container">
                    <div className="zw-split">
                        <StudioReveal className="zw-split__body">
                            <span className="zw-eyebrow">
                                <span className="zw-eyebrow-dot" aria-hidden="true" />
                                Interactive Studio Character
                            </span>
                            <KineticHeading id="companion-heading" text="Calm design. Responsive motion." className="zw-h2" />
                            <p className="zw-lead">
                                Built with the exact Clay Robot from our hero showcase—tracking your cursor, blinking naturally, and responding to every click with spring-driven physics.
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '8px' }}>
                                <motion.button
                                    type="button"
                                    className="zw-btn zw-btn--primary"
                                    whileTap={{ scale: 0.94 }}
                                    transition={SOFT}
                                    onClick={() => setRobotWave((k) => k + 1)}
                                >
                                    Say Hello
                                </motion.button>
                                <motion.button
                                    type="button"
                                    className="zw-btn zw-btn--secondary"
                                    whileTap={{ scale: 0.94 }}
                                    transition={SOFT}
                                    onClick={() => setRobotHop((k) => k + 1)}
                                >
                                    Make It Hop
                                </motion.button>
                            </div>
                        </StudioReveal>

                        <StudioReveal className="zw-robot-panel" delay={0.12}>
                            <ClayRobot
                                clear
                                neutral
                                background={{ top: '#E9E8E4', bottom: '#DBD9D4', shadow: '#56524B', shadowDepth: 55 }}
                                colors={{ clay: '#F4F2EE', visor: '#0B0B0D', eyes: '#42C4B2' }}
                                scale={96}
                                placement={{ x: 0, y: -4, angle: 0, tilt: 0 }}
                                animate
                                delay={0.2}
                                response={{ hop: 6, track: 'page', headTurn: 7, eyeTravel: 7, followSpeed: 6 }}
                                walkSpeed={5}
                                glance={6}
                                advanced={{ eyeGlow: 0.65, sunAngle: 105, occlusion: 1, skyStrength: 0.95, sunStrength: 1.3, sunElevation: 28, gradientCurve: 1.3, cameraDistance: 30, shadowSoftness: 8 }}
                                hopKey={robotHop}
                                waveKey={robotWave}
                                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', aspectRatio: 'auto' }}
                            />
                        </StudioReveal>
                    </div>
                </div>
            </section>

            {/* Guiding Principles */}
            <section className="zw-section" aria-labelledby="principles-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">
                            <span className="zw-eyebrow-dot" style={{ background: '#2464C8' }} aria-hidden="true" />
                            Guiding Principles
                        </span>
                        <KineticHeading id="principles-heading" text="Clarity, structure, and honest work." className="zw-h2" />
                        <p className="zw-lead">
                            Every section communicates plainly, with responsive typography and grounded claims.
                        </p>
                    </div>

                    <div className="zw-grid-4">
                        {CORE_PRINCIPLES.map((item, idx) => {
                            const Icon = PRINCIPLE_ICONS[item.id] || Compass;
                            return (
                                <StudioReveal
                                    key={item.id}
                                    delay={idx * 0.08}
                                    className={`zw-card zw-card--accent-${item.accent}`}
                                    whileHover={{ y: -6 }}
                                    transition={SOFT}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span className="zw-num-display">0{idx + 1}</span>
                                        <div className={`zw-icon-chip zw-icon-chip--${item.accent}`} aria-hidden="true">
                                            <Icon size={18} />
                                        </div>
                                    </div>
                                    <h3 className="zw-h3">{item.title}</h3>
                                    <p style={{ fontSize: '0.94rem', color: 'var(--zw-muted)' }}>
                                        {item.description}
                                    </p>
                                </StudioReveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Solutions Overview — Editable Slots */}
            <section className="zw-section zw-section--alt" aria-labelledby="solutions-preview-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">
                            <span className="zw-eyebrow-dot" style={{ background: '#F0B84B' }} aria-hidden="true" />
                            Solutions Framework
                        </span>
                        <KineticHeading id="solutions-preview-heading" text="Structured around confirmed offerings." className="zw-h2" />
                        <p className="zw-lead">
                            Bracketed entries below are editable placeholders in <code>src/data/contentData.js</code> awaiting confirmation from {SITE_CONFIG.name}.
                        </p>
                    </div>

                    <div className="zw-feature-stack">
                        {SOLUTION_SLOTS.map((slot, index) => {
                            const visual = VISUAL_MAP[slot.visualKey];
                            const isReverse = index % 2 === 1;
                            return (
                                <div key={slot.id}>
                                    <article className={`zw-split ${isReverse ? 'zw-split--reverse' : ''}`}>
                                        <StudioReveal className="zw-split__body">
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                                                <span className="zw-num-display" style={{ color: ACCENT_HEX[slot.accent] }}>
                                                    {slot.index}
                                                </span>
                                                <span className="zw-placeholder-badge">
                                                    <Edit3 size={11} aria-hidden="true" />
                                                    Editable Slot
                                                </span>
                                            </div>
                                            <h3 className="zw-h2" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.3rem)' }}>
                                                {slot.title}
                                            </h3>
                                            <p style={{ color: 'var(--zw-body)', fontSize: '1rem' }}>
                                                {slot.summary}
                                            </p>
                                            <ul className="zw-check-list">
                                                {slot.deliverables.map((deliv) => (
                                                    <li key={deliv}>
                                                        <CheckCircle2 size={16} aria-hidden="true" />
                                                        <span>{deliv}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                            <div style={{ marginTop: '10px' }}>
                                                <Link to="/solutions" className="zw-text-link">
                                                    <span>View solutions framework</span>
                                                    <ArrowRight size={15} aria-hidden="true" />
                                                </Link>
                                            </div>
                                        </StudioReveal>

                                        <StudioReveal className="zw-split__media" delay={0.1}>
                                            <img
                                                src={visual.src}
                                                alt={visual.alt}
                                                width="800"
                                                height="600"
                                                loading="lazy"
                                                decoding="async"
                                            />
                                        </StudioReveal>
                                    </article>
                                    {index < SOLUTION_SLOTS.length - 1 && (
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

            {/* Approach Track */}
            <section className="zw-section" aria-labelledby="approach-preview-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">
                            <span className="zw-eyebrow-dot" style={{ background: '#18324D' }} aria-hidden="true" />
                            How We Work
                        </span>
                        <KineticHeading id="approach-preview-heading" text="Four clear steps forward." className="zw-h2" />
                    </div>

                    <motion.div
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 1.1, ease: [0.65, 0, 0.25, 1] }}
                        style={{
                            height: '2px',
                            background: 'linear-gradient(90deg, #13A89E, #2464C8, #18324D, #F0B84B)',
                            transformOrigin: 'left center',
                            marginBottom: '28px',
                        }}
                    />

                    <div className="zw-grid-4">
                        {APPROACH_STEPS.map((item, idx) => (
                            <StudioReveal key={item.step} delay={idx * 0.09} className="zw-card">
                                <span className="zw-step-number">Step {item.step}</span>
                                <h3 className="zw-h3">{item.title}</h3>
                                <p style={{ fontSize: '0.94rem', color: 'var(--zw-muted)' }}>
                                    {item.description}
                                </p>
                            </StudioReveal>
                        ))}
                    </div>
                </div>
            </section>

            <CtaBanner />
        </>
    );
}
