import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, ShoppingBag, Mail, Info, Users } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import BuyCardModal from '../components/BuyCardModal.jsx';
import { KineticHeading, StudioReveal } from '../components/MotionPrimitives.jsx';
import { getProductBySlug, NFC_COMPARISON_ROWS, PRODUCTS_DATA } from '../data/products.js';
import { SITE_CONFIG, getCanonicalUrl } from '../data/siteConfig.js';
import NotFoundPage from './NotFoundPage.jsx';

export default function ProductDetailPage() {
    const { slug } = useParams();
    const product = getProductBySlug(slug);
    const [checkoutOpen, setCheckoutOpen] = useState(false);
    const [initialPackId, setInitialPackId] = useState('single');

    // Emit verified-only Product JSON-LD structured data for search engines
    useEffect(() => {
        if (!product) return undefined;
        const scriptId = 'zenithway-product-jsonld';
        let el = document.getElementById(scriptId);
        if (!el) {
            el = document.createElement('script');
            el.id = scriptId;
            el.type = 'application/ld+json';
            document.head.appendChild(el);
        }

        const canonicalUrl = getCanonicalUrl(`/products/${product.slug}`);
        const ld = {
            '@context': 'https://schema.org',
            '@type': product.hasCheckout ? 'Product' : product.externalUrl ? 'WebApplication' : 'SoftwareApplication',
            name: product.externalUrl ? product.name : `${SITE_CONFIG.name} ${product.name}`,
            description: product.shortDescription,
            url: product.externalUrl || canonicalUrl,
            image: `${SITE_CONFIG.siteUrl}${product.image}`,
            brand: {
                '@type': 'Brand',
                name: SITE_CONFIG.name,
            },
        };

        if (product.hasCheckout && product.packs.length > 0) {
            ld.offers = product.packs.map((pack) => ({
                '@type': 'Offer',
                name: pack.label,
                price: String(pack.price),
                priceCurrency: 'INR',
                url: canonicalUrl,
            }));
        } else if (product.externalUrl) {
            ld.applicationCategory = 'UtilitiesApplication';
            ld.isAccessibleForFree = true;
            ld.operatingSystem = 'Web';
        } else {
            ld.applicationCategory = 'BusinessApplication';
        }

        el.textContent = JSON.stringify(ld);
        return () => {
            el?.remove();
        };
    }, [product]);

    if (!product) return <NotFoundPage />;

    const isNfc = product.id === 'nfc-smart-card';
    const otherProducts = PRODUCTS_DATA.filter((p) => p.id !== product.id);

    const openPack = (packId) => {
        setInitialPackId(packId);
        setCheckoutOpen(true);
    };

    return (
        <>
            <SeoHead
                title={`${product.name} | ${SITE_CONFIG.name}`}
                description={product.shortDescription}
                path={`/products/${product.slug}/`}
                ogType={product.hasCheckout ? 'product' : 'website'}
                imagePath={product.image}
            />

            <section className="zw-page-hero">
                <div className="zw-container">
                    <Breadcrumb current={product.name} />
                    <div className="zw-split">
                        <div className="zw-split__body">
                            <span className="zw-eyebrow">
                                <span className="zw-eyebrow-dot" aria-hidden="true" />
                                Product {product.number} · {product.statusLabel}
                            </span>
                            <KineticHeading as="h1" text={product.name} className="zw-h1" />
                            <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--zw-navy)' }}>
                                {product.tagline}
                            </p>
                            <p className="zw-lead" style={{ marginTop: 0 }}>{product.description}</p>

                            <div className="zw-alert zw-alert--info" style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '0.86rem' }}>
                                <Info size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
                                <span>{product.availabilityNote}</span>
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '8px' }}>
                                {product.hasCheckout ? (
                                    <button type="button" className="zw-btn zw-btn--primary" onClick={() => openPack('single')}>
                                        <ShoppingBag size={16} aria-hidden="true" />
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
                                        <ArrowUpRight size={16} aria-hidden="true" />
                                    </a>
                                ) : (
                                    <Link to="/contact/" className="zw-btn zw-btn--primary">
                                        <Mail size={16} aria-hidden="true" />
                                        <span>{product.ctaLabel}</span>
                                    </Link>
                                )}
                                <Link to="/products/" className="zw-btn zw-btn--secondary">
                                    <ArrowLeft size={15} aria-hidden="true" />
                                    <span>All Products</span>
                                </Link>
                            </div>
                        </div>

                        <StudioReveal className="zw-split__media">
                            <img
                                src={product.image}
                                alt={product.imageAlt}
                                width="960"
                                height="720"
                                fetchPriority="high"
                                decoding="async"
                            />
                        </StudioReveal>
                    </div>
                </div>
            </section>

            {/* Pack Pricing (NFC Smart Card only — verified original tiers) */}
            {isNfc && (
                <section className="zw-section zw-section--alt" aria-labelledby="packs-heading">
                    <div className="zw-container">
                        <div className="zw-section-header">
                            <span className="zw-eyebrow">Pricing Options</span>
                            <KineticHeading id="packs-heading" text="Choose your pack." className="zw-h2" />
                            <p className="zw-lead">
                                Choose a pack below. Orders are processed securely through Razorpay (UPI, cards, and netbanking).
                            </p>
                        </div>

                        <div className="zw-grid-3">
                            {product.packs.map((pack) => (
                                <StudioReveal
                                    key={pack.id}
                                    className={`zw-card ${pack.popular ? 'zw-card--accent-teal' : 'zw-card--accent-blue'}`}
                                >
                                    <span className={`zw-badge ${pack.popular ? 'zw-badge--gold' : 'zw-badge--blue'}`} style={{ width: 'fit-content' }}>
                                        {pack.badge}
                                    </span>
                                    <h3 className="zw-h3">{pack.label}</h3>
                                    <p style={{ color: 'var(--zw-muted)', fontSize: '0.92rem' }}>
                                        {pack.qty} personalized contactless NFC {pack.qty === 1 ? 'card' : 'cards'}
                                    </p>
                                    <div style={{ marginBlock: '8px' }}>
                                        <span className="zw-num-display">₹{pack.price}</span>{' '}
                                        <span style={{ textDecoration: 'line-through', color: 'var(--zw-muted)', fontSize: '0.95rem' }}>
                                            ₹{pack.originalPrice}
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        className="zw-btn zw-btn--primary"
                                        onClick={() => openPack(pack.id)}
                                        style={{ marginTop: 'auto' }}
                                    >
                                        <ShoppingBag size={15} aria-hidden="true" />
                                        <span>Order {pack.label}</span>
                                    </button>
                                </StudioReveal>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Problem & Solution */}
            <section className="zw-section">
                <div className="zw-container">
                    <div className="zw-grid-2">
                        <StudioReveal className="zw-card zw-card--static zw-card--accent-navy">
                            <span className="zw-eyebrow">The Challenge</span>
                            <h2 className="zw-h3" style={{ fontSize: '1.45rem' }}>Why it matters</h2>
                            <p style={{ color: 'var(--zw-body)' }}>{product.problemStatement}</p>
                        </StudioReveal>
                        <StudioReveal delay={0.08} className="zw-card zw-card--static zw-card--accent-teal">
                            <span className="zw-eyebrow">The Solution</span>
                            <h2 className="zw-h3" style={{ fontSize: '1.45rem' }}>How {product.name} solves it</h2>
                            <p style={{ color: 'var(--zw-body)' }}>{product.ourSolution}</p>
                        </StudioReveal>
                    </div>
                </div>
            </section>

            {/* Full Features + How It Works */}
            <section className="zw-section zw-section--alt">
                <div className="zw-container">
                    <div className="zw-grid-2" style={{ alignItems: 'start' }}>
                        <StudioReveal>
                            <span className="zw-eyebrow">Capabilities</span>
                            <h2 className="zw-h2" style={{ marginBottom: '24px' }}>Key features</h2>
                            <ul className="zw-check-list">
                                {product.features.map((feat) => (
                                    <li key={feat}>
                                        <CheckCircle2 size={17} aria-hidden="true" />
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>
                        </StudioReveal>

                        <StudioReveal delay={0.08}>
                            <span className="zw-eyebrow">Workflow</span>
                            <h2 className="zw-h2" style={{ marginBottom: '24px' }}>How it works</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {product.howItWorks.map((step) => (
                                    <div key={step.step} className="zw-card zw-card--static" style={{ flexDirection: 'row', gap: '16px', padding: '18px 20px' }}>
                                        <span className="zw-num-display" style={{ fontSize: '1.35rem' }}>{step.step}</span>
                                        <div>
                                            <h3 className="zw-h3" style={{ fontSize: '1.05rem', marginBottom: '4px' }}>{step.title}</h3>
                                            <p style={{ fontSize: '0.92rem', color: 'var(--zw-muted)' }}>{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </StudioReveal>
                    </div>
                </div>
            </section>

            {/* Dual-mode Comparison Table (NFC only) */}
            {isNfc && (
                <section className="zw-section" aria-labelledby="compare-heading">
                    <div className="zw-container">
                        <div className="zw-section-header">
                            <span className="zw-eyebrow">Dual-Mode Comparison</span>
                            <KineticHeading id="compare-heading" text="Business vs. Personal mode." className="zw-h2" />
                        </div>
                        <StudioReveal className="zw-table-wrap">
                            <table className="zw-table">
                                <thead>
                                    <tr>
                                        <th scope="col">Dimension</th>
                                        <th scope="col">Business Profile Mode</th>
                                        <th scope="col">Personal Portfolio Mode</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {NFC_COMPARISON_ROWS.map((row) => (
                                        <tr key={row.dimension}>
                                            <td><strong>{row.dimension}</strong></td>
                                            <td>{row.business}</td>
                                            <td>{row.portfolio}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </StudioReveal>
                    </div>
                </section>
            )}

            {/* Target Audience & Related Products */}
            <section className="zw-section zw-section--alt">
                <div className="zw-container" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                    <StudioReveal className="zw-card zw-card--static zw-card--accent-navy">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                            <Users size={18} aria-hidden="true" style={{ color: 'var(--zw-navy)' }} />
                            <h2 className="zw-h3">Ideal for</h2>
                        </div>
                        <div className="zw-tag-row">
                            {product.targetAudience.map((aud) => (
                                <span key={aud} className="zw-tag" style={{ padding: '8px 14px', fontSize: '0.84rem' }}>
                                    {aud}
                                </span>
                            ))}
                        </div>
                    </StudioReveal>

                    <div>
                        <span className="zw-eyebrow">More from {SITE_CONFIG.name}</span>
                        <h2 className="zw-h2" style={{ marginBottom: '22px', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
                            Explore other products.
                        </h2>
                        <div className="zw-grid-3">
                            {otherProducts.map((other, idx) => (
                                <StudioReveal key={other.id} delay={idx * 0.06} className={`zw-card zw-card--accent-${other.accent}`}>
                                    <span className={`zw-badge ${other.hasCheckout ? 'zw-badge--gold' : 'zw-badge--blue'}`} style={{ width: 'fit-content' }}>
                                        {other.statusLabel}
                                    </span>
                                    <h3 className="zw-h3">{other.name}</h3>
                                    <p style={{ color: 'var(--zw-muted)', fontSize: '0.92rem' }}>{other.tagline}</p>
                                    <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
                                        <Link to={`/products/${other.slug}/`} className="zw-text-link">
                                            <span>Explore {other.name}</span>
                                            <ArrowRight size={14} aria-hidden="true" />
                                        </Link>
                                    </div>
                                </StudioReveal>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <CtaBanner />

            <BuyCardModal
                isOpen={checkoutOpen}
                onClose={() => setCheckoutOpen(false)}
                initialPackId={initialPackId}
            />
        </>
    );
}
