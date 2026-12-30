import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, ShoppingBag, Info } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import BuyCardModal from '../components/BuyCardModal.jsx';
import { KineticHeading, StudioReveal } from '../components/MotionPrimitives.jsx';
import { PAGE_META } from '../data/contentData.js';
import { PRODUCTS_DATA } from '../data/products.js';
import { SITE_CONFIG } from '../data/siteConfig.js';

export default function ProductsPage() {
    const [checkoutOpen, setCheckoutOpen] = useState(false);

    return (
        <>
            <SeoHead {...PAGE_META.products} />

            <section className="zw-page-hero">
                <div className="zw-container">
                    <Breadcrumb current="Products" />
                    <div className="zw-page-hero__content">
                        <span className="zw-eyebrow">
                            <span className="zw-eyebrow-dot" style={{ background: '#2464C8' }} aria-hidden="true" />
                            Products &amp; Platforms
                        </span>
                        <KineticHeading as="h1" text="Built for real-world use." className="zw-h1" />
                        <p className="zw-lead">
                            Explore {SITE_CONFIG.name}’s products: contactless NFC digital identity cards, FarmCargo agricultural procurement intelligence, and ToolSaga — our free, browser-private Indian daily utility hub.
                        </p>
                    </div>
                </div>
            </section>

            <section className="zw-section">
                <div className="zw-container">
                    <div className="zw-feature-stack">
                        {PRODUCTS_DATA.map((product, idx) => (
                            <article
                                key={product.id}
                                className={`zw-split ${idx % 2 === 1 ? 'zw-split--reverse' : ''}`}
                            >
                                <StudioReveal className="zw-split__body">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                                        <span className="zw-num-display">{product.number}</span>
                                        <span className="zw-placeholder-badge">{product.family}</span>
                                    </div>
                                    <h2 className="zw-h2">{product.name}</h2>
                                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: 'var(--zw-navy)' }}>
                                        {product.tagline}
                                    </p>
                                    <p style={{ color: 'var(--zw-body)' }}>{product.shortDescription}</p>
                                    <ul className="zw-check-list">
                                        {product.highlightedFeatures.map((feat) => (
                                            <li key={feat}>
                                                <CheckCircle2 size={16} aria-hidden="true" />
                                                <span>{feat}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.84rem', color: 'var(--zw-muted)', marginTop: '4px' }}>
                                        <Info size={14} aria-hidden="true" style={{ flexShrink: 0 }} />
                                        <span>{product.availabilityNote}</span>
                                    </div>

                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '10px' }}>
                                        {product.hasCheckout ? (
                                            <button
                                                type="button"
                                                className="zw-btn zw-btn--primary"
                                                onClick={() => setCheckoutOpen(true)}
                                            >
                                                <ShoppingBag size={15} aria-hidden="true" />
                                                <span>Order from ₹{product.startingPrice}</span>
                                            </button>
                                        ) : product.externalUrl ? (
                                            <a
                                                href={product.externalUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="zw-btn zw-btn--primary"
                                            >
                                                <span>{product.ctaLabel}</span>
                                                <ArrowUpRight size={15} aria-hidden="true" />
                                            </a>
                                        ) : (
                                            <Link to="/contact" className="zw-btn zw-btn--primary">
                                                <span>{product.ctaLabel}</span>
                                                <ArrowRight size={15} aria-hidden="true" />
                                            </Link>
                                        )}
                                        <Link to={`/products/${product.slug}`} className="zw-btn zw-btn--secondary">
                                            <span>View Specifications</span>
                                            <ArrowRight size={15} aria-hidden="true" />
                                        </Link>
                                    </div>
                                </StudioReveal>

                                <StudioReveal className="zw-split__media" delay={0.1}>
                                    <img
                                        src={product.image}
                                        alt={product.imageAlt}
                                        width="960"
                                        height="720"
                                        loading={idx === 0 ? 'eager' : 'lazy'}
                                        decoding="async"
                                    />
                                </StudioReveal>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <CtaBanner />

            <BuyCardModal isOpen={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
        </>
    );
}
