import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import SolutionsPage from './pages/SolutionsPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ApproachPage from './pages/ApproachPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';
import TermsOfUsePage from './pages/TermsOfUsePage.jsx';
import AccessibilityPage from './pages/AccessibilityPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function ScrollManager() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const target = document.getElementById(hash.slice(1));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                return;
            }
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
    }, [pathname, hash]);

    return null;
}

export default function App() {
    return (
        <>
            <ScrollManager />
            <Layout>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/products" element={<ProductsPage />} />
                    <Route path="/products/nfc-business-card" element={<Navigate to="/products/nfc-smart-card/" replace />} />
                    <Route path="/products/nfc-portfolio-card" element={<Navigate to="/products/nfc-smart-card/" replace />} />
                    <Route path="/products/:slug" element={<ProductDetailPage />} />
                    <Route path="/solutions" element={<SolutionsPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/approach" element={<ApproachPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                    <Route path="/terms-of-use" element={<TermsOfUsePage />} />
                    <Route path="/accessibility" element={<AccessibilityPage />} />

                    {/* Legacy portal redirects */}
                    <Route path="/owner/*" element={<Navigate to="/" replace />} />
                    <Route path="/portal/*" element={<Navigate to="/" replace />} />
                    <Route path="/orders/*" element={<Navigate to="/" replace />} />

                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </Layout>
        </>
    );
}
