import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import CapabilitiesShowcase from '../components/CapabilitiesShowcase.jsx';
import { KineticHeading } from '../components/MotionPrimitives.jsx';
import { PAGE_META, PHILOSOPHY_PILLARS } from '../data/contentData.js';
import { SITE_CONFIG } from '../data/siteConfig.js';

export default function SolutionsPage() {
    return (
        <>
            <SeoHead {...PAGE_META.solutions} />

            <section className="zw-page-hero">
                <div className="zw-container">
                    <Breadcrumb current="Solutions" />
                    <div className="zw-page-hero__content">
                        <span className="zw-eyebrow">
                            <span className="zw-eyebrow-dot" style={{ background: '#0066CC' }} aria-hidden="true" />
                            Capabilities &amp; Solutions
                        </span>
                        <KineticHeading as="h1" text="Full-stack engineering for modern startups." className="zw-h1" />
                        <p className="zw-lead">
                            {SITE_CONFIG.studioSummary}
                        </p>
                    </div>
                </div>
            </section>

            <section className="zw-section" aria-labelledby="solutions-cards-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">Core Engineering</span>
                        <KineticHeading id="solutions-cards-heading" text="Six focused disciplines." className="zw-h2" />
                    </div>

                    <CapabilitiesShowcase />

                    <div style={{ marginTop: '36px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                        <Link to="/products/" className="zw-btn zw-btn--primary">
                            <span>Explore Products</span>
                            <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                        <Link to="/approach/" className="zw-btn zw-btn--secondary">
                            <span>View Our 8-Step Process</span>
                            <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="zw-section zw-section--alt">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">Focus Pillars</span>
                        <KineticHeading text="From firmware to cloud." className="zw-h2" />
                    </div>
                    <div className="zw-tag-row">
                        {PHILOSOPHY_PILLARS.map((pillar) => (
                            <span key={pillar} className="zw-tag" style={{ padding: '10px 18px', fontSize: '0.84rem' }}>
                                {pillar}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            <CtaBanner />
        </>
    );
}
