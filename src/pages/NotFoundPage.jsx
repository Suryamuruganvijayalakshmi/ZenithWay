import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import { KineticHeading } from '../components/MotionPrimitives.jsx';
import { PAGE_META } from '../data/contentData.js';
import { SITE_CONFIG } from '../data/siteConfig.js';

export default function NotFoundPage() {
    return (
        <>
            <SeoHead {...PAGE_META.notFound} />

            <section className="zw-section" style={{ paddingBlock: 'clamp(90px, 14vw, 160px)' }}>
                <div className="zw-container" style={{ maxWidth: '720px', textAlign: 'center' }}>
                    <span className="zw-eyebrow" style={{ justifyContent: 'center' }}>
                        <span className="zw-eyebrow-dot" style={{ background: '#F0B84B' }} aria-hidden="true" />
                        404 · Not Found
                    </span>
                    <KineticHeading as="h1" text="Page not found." className="zw-h1" />
                    <p className="zw-lead" style={{ marginInline: 'auto', marginTop: '20px' }}>
                        This page may have moved during the transition to {SITE_CONFIG.name} at {SITE_CONFIG.domain}.
                    </p>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '34px' }}>
                        <Link to="/" className="zw-btn zw-btn--primary">
                            <ArrowLeft size={15} aria-hidden="true" />
                            <span>Back to Home</span>
                        </Link>
                        <Link to="/solutions/" className="zw-btn zw-btn--secondary">
                            <span>Explore Solutions</span>
                            <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
