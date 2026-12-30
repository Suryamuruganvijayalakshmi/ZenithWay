import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../data/siteConfig.js';
import { ROLL, SOFT } from './MotionPrimitives.jsx';

const STAGES = [
    'Initializing Studio',
    'Loading Products & Labs',
    'Ready for What’s Next',
];

const TOTAL_MS = 2150;

export default function StudioPreloader({ forceShow = false, onComplete }) {
    const prefersReduced = useReducedMotion();
    const [visible, setVisible] = useState(() => {
        if (forceShow) return true;
        try {
            return sessionStorage.getItem('zw_preloader_seen') !== '1';
        } catch {
            return true;
        }
    });
    const [progress, setProgress] = useState(0);
    const [stageIdx, setStageIdx] = useState(0);

    useEffect(() => {
        if (forceShow) {
            setVisible(true);
            setProgress(0);
            setStageIdx(0);
        }
    }, [forceShow]);

    useEffect(() => {
        if (!visible) return undefined;

        const duration = prefersReduced ? 350 : TOTAL_MS;
        const start = performance.now();
        let rafId;

        const tick = (now) => {
            const elapsed = now - start;
            const raw = Math.min(1, elapsed / duration);
            // Smooth cubic ease-out so the counter feels weighty and natural
            const eased = 1 - Math.pow(1 - raw, 2.4);
            const pct = Math.round(eased * 100);
            setProgress(pct);

            if (pct >= 82) setStageIdx(2);
            else if (pct >= 38) setStageIdx(1);
            else setStageIdx(0);

            if (raw < 1) {
                rafId = requestAnimationFrame(tick);
            } else {
                try {
                    sessionStorage.setItem('zw_preloader_seen', '1');
                } catch {
                    // ignore storage restrictions
                }
                setTimeout(() => {
                    setVisible(false);
                    onComplete?.();
                }, prefersReduced ? 60 : 220);
            }
        };

        rafId = requestAnimationFrame(tick);

        const onKey = (e) => {
            if (e.key === 'Escape') {
                cancelAnimationFrame(rafId);
                try {
                    sessionStorage.setItem('zw_preloader_seen', '1');
                } catch {
                    // ignore
                }
                setVisible(false);
                onComplete?.();
            }
        };
        window.addEventListener('keydown', onKey);

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('keydown', onKey);
        };
    }, [visible, prefersReduced, onComplete]);

    const handleSkip = () => {
        try {
            sessionStorage.setItem('zw_preloader_seen', '1');
        } catch {
            // ignore
        }
        setVisible(false);
        onComplete?.();
    };

    const brandLetters = 'ZENITHWAY'.split('');

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="zw-preloader"
                    role="status"
                    aria-live="polite"
                    aria-label="Loading ZenithWay Solutions"
                    initial={{ opacity: 1 }}
                    exit={{
                        y: '-100%',
                        transition: { duration: prefersReduced ? 0.25 : 0.78, ease: ROLL },
                    }}
                >
                    {/* Subtle print grain & ambient blooms */}
                    <div className="zw-preloader__grain" aria-hidden="true" />
                    <motion.div
                        className="zw-preloader__glow zw-preloader__glow--teal"
                        aria-hidden="true"
                        animate={prefersReduced ? undefined : { scale: [1, 1.18, 1], opacity: [0.22, 0.36, 0.22] }}
                        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <motion.div
                        className="zw-preloader__glow zw-preloader__glow--blue"
                        aria-hidden="true"
                        animate={prefersReduced ? undefined : { scale: [1.1, 0.96, 1.1], opacity: [0.18, 0.32, 0.18] }}
                        transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
                    />

                    {/* Top chrome */}
                    <div className="zw-preloader__top">
                        <span className="zw-preloader__domain">{SITE_CONFIG.domain}</span>
                        <button type="button" className="zw-preloader__skip" onClick={handleSkip}>
                            Skip
                        </button>
                    </div>

                    {/* Center Emblem + Rolling Wordmark */}
                    <div className="zw-preloader__center">
                        <motion.svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 284 260"
                            className="zw-preloader__emblem"
                            aria-hidden="true"
                            initial={{ scale: 0.88, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={SOFT}
                        >
                            <defs>
                                <linearGradient id="zw-pre-globe" x1="25" y1="240" x2="125" y2="20" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#13A89E" />
                                    <stop offset="1" stopColor="#42C4B2" />
                                </linearGradient>
                                <linearGradient id="zw-pre-tower" x1="120" y1="235" x2="240" y2="30" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#2464C8" />
                                    <stop offset="1" stopColor="#5B9BFF" />
                                </linearGradient>
                            </defs>
                            <g strokeLinecap="round" strokeLinejoin="round">
                                <motion.path
                                    d="M119 18C63 37 27 88 27 143c0 42 17 78 46 101"
                                    fill="none"
                                    stroke="url(#zw-pre-globe)"
                                    strokeWidth="8"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 0.9, ease: ROLL }}
                                />
                                <motion.path
                                    d="M119 44C82 62 59 99 59 143c0 37 13 69 37 92M119 72C99 88 89 114 89 143c0 35 9 66 30 92"
                                    fill="none"
                                    stroke="url(#zw-pre-globe)"
                                    strokeWidth="5"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 0.95, delay: 0.14, ease: ROLL }}
                                />
                                <motion.path
                                    d="M37 101c23 12 50 18 82 18M27 143h92M40 185c22-11 49-17 79-17"
                                    fill="none"
                                    stroke="url(#zw-pre-globe)"
                                    strokeWidth="5"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 0.85, delay: 0.25, ease: ROLL }}
                                />
                                <motion.path
                                    d="M119 235V66l63-37v206Z"
                                    fill="url(#zw-pre-tower)"
                                    initial={{ scaleY: 0, originY: 1 }}
                                    animate={{ scaleY: 1 }}
                                    transition={{ duration: 0.72, delay: 0.28, ease: ROLL }}
                                    style={{ transformOrigin: '150px 235px' }}
                                />
                                <motion.path
                                    d="M182 229V91l56 31v107Z"
                                    fill="#F0B84B"
                                    initial={{ scaleY: 0 }}
                                    animate={{ scaleY: 1 }}
                                    transition={{ duration: 0.72, delay: 0.42, ease: ROLL }}
                                    style={{ transformOrigin: '210px 235px' }}
                                />
                                <motion.path
                                    d="M139 75v142M160 62v155"
                                    stroke="#DCEBFF"
                                    strokeWidth="5"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.72, duration: 0.35 }}
                                />
                                <motion.path
                                    d="M200 111v106M220 123v94"
                                    stroke="#FFF4D9"
                                    strokeWidth="5"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.82, duration: 0.35 }}
                                />
                                <motion.path
                                    d="M18 235h248"
                                    stroke="#FFFFFF"
                                    strokeWidth="8"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 0.65, delay: 0.12, ease: ROLL }}
                                />
                            </g>
                        </motion.svg>

                        <div className="zw-preloader__wordmark" aria-hidden="true">
                            {brandLetters.map((ch, i) => (
                                <span key={i} className="zw-preloader__clip">
                                    <motion.span
                                        initial={{ y: '112%' }}
                                        animate={{ y: '0%' }}
                                        transition={{
                                            duration: 0.75,
                                            delay: 0.22 + i * 0.045,
                                            ease: ROLL,
                                        }}
                                    >
                                        {ch}
                                    </motion.span>
                                </span>
                            ))}
                        </div>

                        <motion.p
                            className="zw-preloader__sub"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.68, duration: 0.5 }}
                        >
                            SOLUTIONS · {SITE_CONFIG.tagline}
                        </motion.p>
                    </div>

                    {/* Bottom Progress Bar & Counter */}
                    <div className="zw-preloader__bottom">
                        <div className="zw-preloader__meta">
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={stageIdx}
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -6 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {STAGES[stageIdx]}
                                </motion.span>
                            </AnimatePresence>
                            <span className="zw-preloader__pct">{String(progress).padStart(2, '0')}%</span>
                        </div>
                        <div className="zw-preloader__track" aria-hidden="true">
                            <motion.div
                                className="zw-preloader__bar"
                                style={{ scaleX: progress / 100 }}
                            />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
