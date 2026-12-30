import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig.js';
import { SOFT, StudioReveal } from './MotionPrimitives.jsx';

export default function CtaBanner({
    heading = `Ready for what’s next?`,
    description = `Connect with ${SITE_CONFIG.name} (formerly ${SITE_CONFIG.formerName}) via ${SITE_CONFIG.contact.email}, or call 9715915555 / 9842253267.`,
    primaryLabel = 'Contact Us',
    primaryTo = '/contact/',
    secondaryLabel = 'Our Approach',
    secondaryTo = '/approach/',
}) {
    return (
        <section className="zw-section">
            <div className="zw-container">
                <StudioReveal className="zw-cta-box">
                    <div>
                        <span className="zw-eyebrow zw-eyebrow--light">
                            <span className="zw-eyebrow-dot" style={{ background: 'var(--zw-gold)' }} aria-hidden="true" />
                            {SITE_CONFIG.tagline}
                        </span>
                        <h2 className="zw-h2">{heading}</h2>
                        <p>{description}</p>
                    </div>
                    <div className="zw-cta-actions">
                        <motion.div whileTap={{ scale: 0.96 }} transition={SOFT}>
                            <Link to={primaryTo} className="zw-btn zw-btn--gold">
                                <span>{primaryLabel}</span>
                                <ArrowRight size={15} aria-hidden="true" />
                            </Link>
                        </motion.div>
                        {secondaryLabel && (
                            <motion.div whileTap={{ scale: 0.96 }} transition={SOFT}>
                                <Link to={secondaryTo} className="zw-btn zw-btn--ghost-light">
                                    <span>{secondaryLabel}</span>
                                </Link>
                            </motion.div>
                        )}
                    </div>
                </StudioReveal>
            </div>
        </section>
    );
}
