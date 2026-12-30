import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import { PAGE_META } from '../data/contentData.js';
import { SITE_CONFIG } from '../data/siteConfig.js';

export default function NotFoundPage() {
    return (
        <>
            <SeoHead {...PAGE_META.notFound} />

            <section className="zw-section" style={{ paddingBlock: 'clamp(72px, 12vw, 140px)' }}>
                <div className="zw-container" style={{ maxWidth: '680px', textAlign: 'center' }}>
                    <span className="zw-eyebrow" style={{ justifyContent: 'center' }}>404 · Page Not Found</span>
                    <h1 className="zw-h1">We couldn’t find that page.</h1>
                    <p className="zw-lead" style={{ marginInline: 'auto', marginTop: '18px' }}>
                        The link may have moved as part of the transition to {SITE_CONFIG.name}. Choose a destination below to continue.
                    </p>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '32px' }}>
                        <Link to="/" className="zw-btn zw-btn--primary">
                            <ArrowLeft size={16} aria-hidden="true" />
                            <span>Back to Home</span>
                        </Link>
                        <Link to="/solutions" className="zw-btn zw-btn--secondary">
                            <span>Explore Solutions</span>
                            <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
