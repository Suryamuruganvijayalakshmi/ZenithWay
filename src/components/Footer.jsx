import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../data/siteConfig.js';
import { ParallaxWordmark } from './MotionPrimitives.jsx';

export default function Footer({ onReplayIntro }) {
    const year = 2025;

    return (
        <footer className="zw-footer">
            <div className="zw-container">
                <div className="zw-footer__top">
                    <div>
                        <Link
                            to="/"
                            aria-label={`${SITE_CONFIG.name} — Home`}
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '10px',
                                background: '#FFFFFF',
                                padding: '8px 14px',
                                borderRadius: '14px',
                                marginBottom: '16px',
                            }}
                        >
                            <img
                                src={SITE_CONFIG.logoLightPath}
                                alt={SITE_CONFIG.name}
                                className="zw-footer__logo"
                                width="56"
                                height="56"
                                loading="lazy"
                                decoding="async"
                                style={{ height: '54px', width: 'auto', aspectRatio: '1 / 1', objectFit: 'contain', marginBottom: 0 }}
                            />
                            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.04rem', color: '#071A3E', lineHeight: 1.1 }}>
                                ZenithWay<br />
                                <span style={{ fontSize: '0.66rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#0066CC' }}>Technologies</span>
                            </span>
                        </Link>
                        <p style={{ maxWidth: '34ch', color: '#C7D7E6', fontSize: '0.94rem', lineHeight: 1.6 }}>
                            {SITE_CONFIG.tagline}
                        </p>
                        <p style={{ maxWidth: '34ch', color: '#9BB4CB', fontSize: '0.84rem', marginTop: '8px' }}>
                            Formerly {SITE_CONFIG.formerName} · {SITE_CONFIG.domain}
                        </p>
                    </div>

                    <div>
                        <h2 className="zw-footer__heading">Products &amp; Expertise</h2>
                        <ul className="zw-footer__links">
                            <li><Link to="/products/">All Products</Link></li>
                            <li><Link to="/products/nfc-smart-card/">NFC Smart Card</Link></li>
                            <li><Link to="/products/farmcargo/">FarmCargo</Link></li>
                            <li><Link to="/products/toolsaga/">ToolSaga</Link></li>
                            <li><Link to="/products/lostpoll/">LostPoll</Link></li>
                            <li><Link to="/#capabilities">Software &amp; AI</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="zw-footer__heading">Social &amp; Policies</h2>
                        <ul className="zw-footer__links">
                            <li>
                                <a href={SITE_CONFIG.socialLinks.instagram} target="_blank" rel="noopener noreferrer">
                                    Instagram
                                </a>
                            </li>
                            <li>
                                <a href={SITE_CONFIG.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                                    LinkedIn
                                </a>
                            </li>
                            <li><Link to="/privacy-policy/">Privacy Policy</Link></li>
                            <li><Link to="/terms-of-use/">Terms of Use</Link></li>
                            <li><Link to="/accessibility/">Accessibility</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="zw-footer__heading">Contact</h2>
                        <ul className="zw-footer__links">
                            <li>
                                <a href={`mailto:${SITE_CONFIG.contact.email}`}>
                                    {SITE_CONFIG.contact.email}
                                </a>
                            </li>
                            {SITE_CONFIG.contact.phones.map((phone) => (
                                <li key={phone}>
                                    <a href={`tel:${phone}`}>{phone}</a>
                                </li>
                            ))}
                            <li style={{ color: '#C7D7E6', fontSize: '0.9rem', lineHeight: 1.5 }}>
                                {SITE_CONFIG.contact.address}
                            </li>
                        </ul>
                    </div>
                </div>

                <ParallaxWordmark text="ZENITHWAY" className="zw-footer-wordmark" />

                <div className="zw-footer__bottom">
                    <span>© {year} {SITE_CONFIG.name}. All rights reserved.</span>
                    {onReplayIntro && (
                        <button
                            type="button"
                            onClick={onReplayIntro}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: '#42C4B2',
                                cursor: 'pointer',
                                fontFamily: 'inherit',
                                fontSize: '0.76rem',
                                letterSpacing: '0.09em',
                                textTransform: 'uppercase',
                            }}
                        >
                            ↺ Replay Intro
                        </button>
                    )}
                    <span className="zw-footer__tagline">{SITE_CONFIG.tagline}</span>
                </div>
            </div>
        </footer>
    );
}
