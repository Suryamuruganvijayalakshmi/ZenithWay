import React from 'react';
import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig.js';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

export default function Layout({ children }) {
    return (
        <div className="zw-shell">
            <a href="#main-content" className="skip-link">
                Skip to main content
            </a>

            {SITE_CONFIG.showPlaceholderNotice && (
                <div className="zw-notice-strip" role="region" aria-label="Review notice">
                    <div className="zw-container zw-notice-strip__inner">
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            <Info size={15} aria-hidden="true" style={{ color: '#F0B84B', flexShrink: 0 }} />
                            <span>
                                Preview draft: Bracketed fields indicate editable placeholders awaiting verified {SITE_CONFIG.name} details.
                            </span>
                        </span>
                        <Link to="/contact">Review contact placeholders</Link>
                    </div>
                </div>
            )}

            <Navbar />

            <main id="main-content" className="zw-main" tabIndex={-1}>
                {children}
            </main>

            <Footer />
        </div>
    );
}
