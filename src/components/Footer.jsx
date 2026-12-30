import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../data/siteConfig.js';

export default function Footer() {
    const year = new Date().getFullYear();
    const activeSocials = Object.entries(SITE_CONFIG.socialLinks).filter(
        ([, url]) => typeof url === 'string' && url.startsWith('https://')
    );

    return (
        <footer className="zw-footer">
            <div className="zw-container">
                <div className="zw-footer__top">
                    <div>
                        <Link to="/" aria-label={`${SITE_CONFIG.name} — Home`} style={{ display: 'inline-block' }}>
                            <img
                                src={SITE_CONFIG.logoLightPath}
                                alt={SITE_CONFIG.name}
                                className="zw-footer__logo"
                                width="160"
                                height="40"
                                loading="lazy"
                                decoding="async"
                            />
                        </Link>
                        <p style={{ maxWidth: '34ch', color: '#C7D7E6', fontSize: '0.94rem', lineHeight: 1.6 }}>
                            {SITE_CONFIG.tagline}
                        </p>
                        <p style={{ maxWidth: '34ch', color: '#9BB4CB', fontSize: '0.84rem', marginTop: '8px' }}>
                            Formerly {SITE_CONFIG.formerName} · {SITE_CONFIG.domain}
                        </p>
                    </div>

                    <div>
                        <h2 className="zw-footer__heading">Products</h2>
                        <ul className="zw-footer__links">
                            <li><Link to="/products">All Products</Link></li>
                            <li><Link to="/products/nfc-smart-card">NFC Smart Card</Link></li>
                            <li><Link to="/products/farmcargo">FarmCargo</Link></li>
                            <li><Link to="/solutions">Solutions</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/approach">Our Approach</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="zw-footer__heading">Policies</h2>
                        <ul className="zw-footer__links">
                            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                            <li><Link to="/terms-of-use">Terms of Use</Link></li>
                            <li><Link to="/accessibility">Accessibility Statement</Link></li>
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
                            {activeSocials.length > 0 &&
                                activeSocials.map(([network, url]) => (
                                    <li key={network}>
                                        <a
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ textTransform: 'capitalize' }}
                                        >
                                            {network}
                                        </a>
                                    </li>
                                ))}
                        </ul>
                    </div>
                </div>

                <div className="zw-footer__bottom">
                    <span>© {year} {SITE_CONFIG.name}. All rights reserved.</span>
                    <span className="zw-footer__tagline">{SITE_CONFIG.tagline}</span>
                </div>
            </div>
        </footer>
    );
}
