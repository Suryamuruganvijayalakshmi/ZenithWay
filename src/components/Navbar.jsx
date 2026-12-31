import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE_CONFIG } from '../data/siteConfig.js';
import { SOFT } from './MotionPrimitives.jsx';

const NAV_ITEMS = [
    { label: 'Products', to: '/products/' },
    { label: 'Solutions', to: '/solutions/' },
    { label: 'Approach', to: '/approach/' },
    { label: 'About', to: '/about/' },
    { label: 'Contact', to: '/contact/' },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 12);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!mobileOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setMobileOpen(false);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [mobileOpen]);

    return (
        <header className={`zw-header ${scrolled ? 'is-scrolled' : ''}`}>
            <div className="zw-container zw-header__inner">
                <Link
                    to="/"
                    className="zw-brand-link"
                    aria-label={`${SITE_CONFIG.name} — Home`}
                >
                    <img
                        src={SITE_CONFIG.logoPath}
                        alt={SITE_CONFIG.name}
                        className="zw-brand-logo"
                        width="44"
                        height="44"
                        decoding="async"
                        style={{ height: '44px', width: 'auto', aspectRatio: '1 / 1', objectFit: 'contain', mixBlendMode: 'multiply' }}
                    />
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.02rem', letterSpacing: '-0.02em', color: 'var(--zw-navy)' }}>
                        ZenithWay <span style={{ color: '#0066CC', fontWeight: 600 }}>Technologies</span>
                    </span>
                </Link>

                <nav className="zw-nav" aria-label="Primary navigation">
                    {NAV_ITEMS.map((item) => {
                        const active = pathname === item.to || (item.to !== '/' && pathname.startsWith(item.to.replace(/\/$/, '')));
                        return (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                className={`zw-nav-link ${active ? 'is-active' : ''}`}
                                style={{ position: 'relative' }}
                            >
                                {item.label}
                                {active && (
                                    <motion.span
                                        layoutId="zw-nav-active-bar"
                                        className="zw-nav-active-bar"
                                        transition={SOFT}
                                        aria-hidden="true"
                                    />
                                )}
                            </NavLink>
                        );
                    })}
                </nav>

                <div className="zw-header__actions">
                    <Link to="/contact/" className="zw-btn zw-btn--primary zw-btn--sm zw-btn--desktop">
                        <span>Get in Touch</span>
                        <ArrowRight size={14} aria-hidden="true" />
                    </Link>

                    <button
                        type="button"
                        className="zw-mobile-toggle"
                        aria-expanded={mobileOpen}
                        aria-controls="zw-mobile-navigation"
                        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        onClick={() => setMobileOpen((prev) => !prev)}
                    >
                        {mobileOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {mobileOpen && (
                    <motion.nav
                        id="zw-mobile-navigation"
                        className="zw-mobile-drawer is-open"
                        aria-label="Mobile navigation"
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={SOFT}
                    >
                        <div className="zw-mobile-nav-list">
                            <NavLink to="/" end className="zw-mobile-nav-link">
                                Home
                            </NavLink>
                            {NAV_ITEMS.map((item) => (
                                <NavLink key={item.to} to={item.to} className="zw-mobile-nav-link">
                                    {item.label}
                                </NavLink>
                            ))}
                        </div>
                        <Link to="/contact/" className="zw-btn zw-btn--primary" style={{ width: '100%' }}>
                            <span>Get in Touch</span>
                            <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
}
