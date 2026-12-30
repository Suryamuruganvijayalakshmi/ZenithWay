import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../data/siteConfig.js';

export default function Footer() {
    const year = new Date().getFullYear();
    const hasVerifiedEmail = !SITE_CONFIG.contact.email.startsWith('[');
    const hasVerifiedPhone = !SITE_CONFIG.contact.phone.startsWith('[');
    const hasVerifiedAddress = !SITE_CONFIG.contact.address.startsWith('[');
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
                            {SITE_CONFIG.tagline}. Structured, accessible digital presentation built for clarity and owner verification.
                        </p>
                    </div>

                    <div>
                        <h2 className="zw-footer__heading">Navigation</h2>
                        <ul className="zw-footer__links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/solutions">Solutions</Link></li>
                            <li><Link to="/approach">Our Approach</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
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
                        <h2 className="zw-footer__heading">Contact Details</h2>
                        <ul className="zw-footer__links">
                            <li>
                                {hasVerifiedEmail ? (
                                    <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a>
                                ) : (
                                    <span style={{ color: '#F0D089', fontSize: '0.88rem' }}>
                                        Email: {SITE_CONFIG.contact.email}
                                    </span>
                                )}
                            </li>
                            <li>
                                {hasVerifiedPhone ? (
                                    <a href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`}>{SITE_CONFIG.contact.phone}</a>
                                ) : (
                                    <span style={{ color: '#F0D089', fontSize: '0.88rem' }}>
                                        Phone: {SITE_CONFIG.contact.phone}
                                    </span>
                                )}
                            </li>
                            <li>
                                {hasVerifiedAddress ? (
                                    <span style={{ color: '#C7D7E6', fontSize: '0.88rem' }}>{SITE_CONFIG.contact.address}</span>
                                ) : (
                                    <span style={{ color: '#F0D089', fontSize: '0.88rem' }}>
                                        Location: {SITE_CONFIG.contact.address}
                                    </span>
                                )}
                            </li>
                            {activeSocials.length > 0 ? (
                                activeSocials.map(([network, url]) => (
                                    <li key={network}>
                                        <a href={url} target="_blank" rel="noopener noreferrer" style={{ textTransform: 'capitalize' }}>
                                            {network}
                                        </a>
                                    </li>
                                ))
                            ) : (
                                <li style={{ color: '#B9CDDF', fontSize: '0.86rem' }}>
                                    Social profiles: [Add verified URLs]
                                </li>
                            )}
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
