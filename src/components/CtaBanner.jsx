import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig.js';

export default function CtaBanner({
    heading = `Ready to connect with ${SITE_CONFIG.name}?`,
    description = 'Share your goals, timeline, or questions. Reach out to start a clear, focused conversation.',
    primaryLabel = 'Contact Us',
    primaryTo = '/contact',
    secondaryLabel = 'View Our Approach',
    secondaryTo = '/approach',
}) {
    return (
        <section className="zw-section">
            <div className="zw-container">
                <div className="zw-cta-box">
                    <div>
                        <span className="zw-eyebrow zw-eyebrow--gold">{SITE_CONFIG.tagline}</span>
                        <h2 className="zw-h2">{heading}</h2>
                        <p>{description}</p>
                    </div>
                    <div className="zw-cta-actions">
                        <Link to={primaryTo} className="zw-btn zw-btn--gold">
                            <span>{primaryLabel}</span>
                            <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                        {secondaryLabel && (
                            <Link to={secondaryTo} className="zw-btn zw-btn--ghost-light">
                                <span>{secondaryLabel}</span>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
