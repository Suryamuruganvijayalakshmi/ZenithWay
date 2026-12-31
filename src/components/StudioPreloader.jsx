import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../data/siteConfig.js';

const TOTAL_MS = 1150;
const EASE_OUT = [0.22, 1, 0.36, 1];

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

    useEffect(() => {
        if (forceShow) {
            setVisible(true);
        }
    }, [forceShow]);

    useEffect(() => {
        if (!visible) return undefined;

        const duration = prefersReduced ? 220 : TOTAL_MS;
        const doneTimer = window.setTimeout(() => {
            try {
                sessionStorage.setItem('zw_preloader_seen', '1');
            } catch {
                // ignore storage restrictions
            }
            setVisible(false);
            onComplete?.();
        }, duration);

        const onKey = (e) => {
            if (e.key === 'Escape') {
                clearTimeout(doneTimer);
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
            clearTimeout(doneTimer);
            window.removeEventListener('keydown', onKey);
        };
    }, [visible, prefersReduced, onComplete]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="zw-preloader"
                    role="status"
                    aria-live="polite"
                    aria-label="Loading ZenithWay Technologies"
                    initial={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        transition: { duration: prefersReduced ? 0.15 : 0.42, ease: EASE_OUT },
                    }}
                >
                    <motion.div
                        className="zw-preloader__content"
                        initial={{ opacity: 0, y: prefersReduced ? 0 : 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: prefersReduced ? 0.15 : 0.5, ease: EASE_OUT }}
                    >
                        <img
                            src={SITE_CONFIG.logoPath}
                            alt={SITE_CONFIG.name}
                            className="zw-preloader__logo"
                            width="160"
                            height="160"
                            style={{ width: '160px', height: '160px', aspectRatio: '1 / 1', objectFit: 'contain', mixBlendMode: 'multiply' }}
                        />

                        <div className="zw-preloader__track" aria-hidden="true">
                            <motion.div
                                className="zw-preloader__bar"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{
                                    duration: prefersReduced ? 0.18 : 0.92,
                                    delay: prefersReduced ? 0 : 0.08,
                                    ease: EASE_OUT,
                                }}
                            />
                        </div>

                        <p className="zw-preloader__tagline">{SITE_CONFIG.tagline}</p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
