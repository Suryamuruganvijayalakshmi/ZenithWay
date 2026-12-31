import React, { useState, useCallback } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig.js';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import StudioPreloader from './StudioPreloader.jsx';
import { FLUID, ROLL, ScrollProgressBar } from './MotionPrimitives.jsx';

export default function Layout({ children }) {
    const { pathname } = useLocation();
    const isHome = pathname === '/';
    const [replayKey, setReplayKey] = useState(0);

    const handleReplayIntro = useCallback(() => {
        setReplayKey((k) => k + 1);
    }, []);

    return (
        <MotionConfig reducedMotion="user" transition={FLUID}>
            <StudioPreloader
                key={replayKey}
                forceShow={replayKey > 0}
            />

            <div className="zw-shell">
                <ScrollProgressBar />
                <div className="zw-global-grain" aria-hidden="true" />

                <a href="#main-content" className="skip-link">
                    Skip to main content
                </a>

                {!isHome && SITE_CONFIG.showRebrandBanner && (
                    <div className="zw-notice-strip" role="region" aria-label="Brand transition notice">
                        <div className="zw-container zw-notice-strip__inner">
                            <span>
                                <strong>{SITE_CONFIG.name}</strong>, formerly {SITE_CONFIG.formerName} — now at{' '}
                                <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{SITE_CONFIG.domain}</span>.
                            </span>
                            <Link to="/about#rebrand" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                <span>About the update</span>
                                <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                )}

                {!isHome && <Navbar />}

                <main id="main-content" className="zw-main" tabIndex={-1}>
                    <motion.div
                        key={pathname}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.34, ease: ROLL }}
                    >
                        {children}
                    </motion.div>
                </main>

                <Footer onReplayIntro={handleReplayIntro} />
            </div>
        </MotionConfig>
    );
}
