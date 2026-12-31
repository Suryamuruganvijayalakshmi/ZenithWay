import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { APPROACH_STEPS } from '../data/contentData.js';
import { ROLL, SOFT } from './MotionPrimitives.jsx';

const STEP_PHASES = [
    'Discover',
    'Discover',
    'Architect',
    'Architect',
    'Engineer',
    'Engineer',
    'Launch',
    'Launch',
];

function PhaseGraphic({ phase }) {
    if (phase === 'Discover') {
        return (
            <svg viewBox="0 0 260 180" className="zw-motion-svg" aria-hidden="true">
                {[30, 52, 74].map((r, i) => (
                    <motion.circle
                        key={r}
                        cx="130"
                        cy="90"
                        r={r}
                        fill="none"
                        stroke={i === 2 ? 'rgba(56,189,248,0.22)' : 'rgba(56,189,248,0.45)'}
                        strokeWidth="1.5"
                        animate={{ scale: [1, 1.07, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.35 }}
                        style={{ transformOrigin: '130px 90px' }}
                    />
                ))}
                <motion.line
                    x1="130"
                    y1="90"
                    x2="196"
                    y2="52"
                    stroke="#F59E0B"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                    style={{ transformOrigin: '130px 90px' }}
                />
                <circle cx="130" cy="90" r="6" fill="#F59E0B" />
            </svg>
        );
    }

    if (phase === 'Architect') {
        return (
            <svg viewBox="0 0 260 180" className="zw-motion-svg" aria-hidden="true">
                <motion.rect
                    x="44"
                    y="38"
                    width="74"
                    height="52"
                    rx="10"
                    fill="rgba(0,102,204,0.22)"
                    stroke="#38BDF8"
                    strokeWidth="1.8"
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45, ease: ROLL }}
                />
                <motion.rect
                    x="142"
                    y="38"
                    width="74"
                    height="52"
                    rx="10"
                    fill="rgba(245,158,11,0.18)"
                    stroke="#F59E0B"
                    strokeWidth="1.8"
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45, delay: 0.12, ease: ROLL }}
                />
                <motion.rect
                    x="74"
                    y="108"
                    width="112"
                    height="36"
                    rx="10"
                    fill="rgba(255,255,255,0.08)"
                    stroke="rgba(255,255,255,0.55)"
                    strokeWidth="1.6"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.45, delay: 0.24, ease: ROLL }}
                />
                <motion.line
                    x1="118"
                    y1="64"
                    x2="142"
                    y2="64"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    animate={{ strokeDashoffset: [8, 0] }}
                    transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
                />
                <line x1="130" y1="64" x2="130" y2="108" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
            </svg>
        );
    }

    if (phase === 'Engineer') {
        return (
            <svg viewBox="0 0 260 180" className="zw-motion-svg" aria-hidden="true">
                {[0, 1, 2, 3].map((i) => {
                    const y = 44 + i * 28;
                    const widths = [120, 152, 96, 136];
                    return (
                        <motion.rect
                            key={i}
                            x="54"
                            y={y}
                            width={widths[i]}
                            height="14"
                            rx="7"
                            fill={i === 1 ? '#F59E0B' : i % 2 === 0 ? '#38BDF8' : 'rgba(255,255,255,0.38)'}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.5, delay: i * 0.1, ease: ROLL }}
                            style={{ transformOrigin: '54px center' }}
                        />
                    );
                })}
                <motion.circle
                    cx="212"
                    cy="90"
                    r="16"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2.5"
                    strokeDasharray="8 6"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                />
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 260 180" className="zw-motion-svg" aria-hidden="true">
            <motion.path
                d="M 38 142 Q 112 126 164 80 T 218 36"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: ROLL }}
            />
            <motion.path
                d="M 218 22 L 222 33 L 233 37 L 222 41 L 218 52 L 214 41 L 203 37 L 214 33 Z"
                fill="#F59E0B"
                animate={{ scale: [0.9, 1.2, 0.9], rotate: [0, 12, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
            <motion.circle
                cx="38"
                cy="142"
                r="6"
                fill="#FFFFFF"
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
            />
        </svg>
    );
}

export default function JourneyTimeline() {
    const [activeIdx, setActiveIdx] = useState(0);
    const total = APPROACH_STEPS.length;
    const current = APPROACH_STEPS[activeIdx];
    const phase = STEP_PHASES[activeIdx];
    const progress = (activeIdx + 1) / total;

    return (
        <div className="zw-journey">
            {/* Horizontal Animated Stepper Track */}
            <div className="zw-journey-track-wrap">
                <div className="zw-journey-track" aria-hidden="true">
                    <motion.div
                        className="zw-journey-track__fill"
                        animate={{ scaleX: progress }}
                        transition={{ duration: 0.45, ease: ROLL }}
                    />
                </div>
                <div className="zw-journey-nodes" role="tablist" aria-label="8-step engineering journey">
                    {APPROACH_STEPS.map((item, idx) => {
                        const isActive = idx === activeIdx;
                        const isComplete = idx < activeIdx;
                        return (
                            <button
                                key={item.step}
                                type="button"
                                role="tab"
                                id={`journey-tab-${item.step}`}
                                aria-selected={isActive}
                                aria-controls={`journey-panel-${item.step}`}
                                className={`zw-journey-node ${isActive ? 'is-active' : ''} ${isComplete ? 'is-done' : ''}`}
                                onClick={() => setActiveIdx(idx)}
                            >
                                <span className="zw-journey-node__dot">
                                    {item.step}
                                </span>
                                <span className="zw-journey-node__label">{item.title}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Active Step Kinetic Stage */}
            <div className="zw-journey-stage">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={current.step}
                        role="tabpanel"
                        id={`journey-panel-${current.step}`}
                        aria-labelledby={`journey-tab-${current.step}`}
                        className="zw-journey-card"
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.34, ease: ROLL }}
                    >
                        <div className="zw-journey-card__body">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                                <span className="zw-journey-phase-pill">{phase}</span>
                                <span style={{ fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(244,247,251,0.65)' }}>
                                    Step {current.step} of 0{total}
                                </span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', flexWrap: 'wrap' }}>
                                <span className="zw-journey-big-num">{current.step}</span>
                                <h3 className="zw-h2" style={{ color: '#FFFFFF', fontSize: 'clamp(1.85rem, 3.2vw, 2.6rem)' }}>
                                    {current.title}
                                </h3>
                            </div>

                            <p style={{ color: 'rgba(244,247,251,0.8)', fontSize: '1.05rem', maxWidth: '52ch' }}>
                                {current.desc}
                            </p>

                            <div className="zw-journey-card__actions">
                                <div className="zw-cap-controls">
                                    <button
                                        type="button"
                                        className="zw-round-btn zw-round-btn--dark"
                                        aria-label="Previous step"
                                        onClick={() => setActiveIdx((activeIdx - 1 + total) % total)}
                                    >
                                        <ChevronLeft size={16} aria-hidden="true" />
                                    </button>
                                    <button
                                        type="button"
                                        className="zw-round-btn zw-round-btn--dark"
                                        aria-label="Next step"
                                        onClick={() => setActiveIdx((activeIdx + 1) % total)}
                                    >
                                        <ChevronRight size={16} aria-hidden="true" />
                                    </button>
                                </div>
                                <Link to="/approach/" className="zw-btn zw-btn--gold zw-btn--sm">
                                    <span>View full process</span>
                                    <ArrowRight size={14} aria-hidden="true" />
                                </Link>
                            </div>
                        </div>

                        <div className="zw-journey-card__visual">
                            <PhaseGraphic phase={phase} />
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Compact Overview Chips */}
            <div className="zw-journey-chips" aria-label="Jump to journey step">
                {APPROACH_STEPS.map((item, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                        <button
                            key={item.step}
                            type="button"
                            className={`zw-journey-chip ${isActive ? 'is-active' : ''}`}
                            onClick={() => setActiveIdx(idx)}
                            aria-pressed={isActive}
                        >
                            {isActive && (
                                <motion.span
                                    layoutId="journey-active-pill"
                                    className="zw-journey-chip__bg"
                                    transition={SOFT}
                                    aria-hidden="true"
                                />
                            )}
                            <span style={{ position: 'relative', zIndex: 1 }}>{item.step} · {item.title}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
