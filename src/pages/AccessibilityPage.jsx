import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import { PAGE_META } from '../data/contentData.js';
import { SITE_CONFIG } from '../data/siteConfig.js';

export default function AccessibilityPage() {
    return (
        <>
            <SeoHead {...PAGE_META.accessibility} />

            <section className="zw-page-hero">
                <div className="zw-container">
                    <Breadcrumb current="Accessibility Statement" />
                    <div className="zw-page-hero__content">
                        <span className="zw-eyebrow">Accessibility</span>
                        <h1 className="zw-h1">Accessibility Statement</h1>
                        <p className="zw-lead">
                            {SITE_CONFIG.name} is committed to making {SITE_CONFIG.domain} clear, usable, and navigable across devices and assistive technologies.
                        </p>
                    </div>
                </div>
            </section>

            <section className="zw-section">
                <div className="zw-container">
                    <div className="zw-prose">
                        <section>
                            <h2>Implemented Accessibility Practices</h2>
                            <ul>
                                <li>Semantic HTML landmarks (header, nav, main, footer) with a keyboard skip link.</li>
                                <li>One clear H1 heading per page followed by structured H2 and H3 hierarchy.</li>
                                <li>Visible keyboard focus outlines across links, buttons, disclosures, and form controls.</li>
                                <li>High-contrast text pairings derived from the approved navy, teal, blue, and gold palette.</li>
                                <li>Concise alternative text on informative visuals and proper labels/errors on form inputs.</li>
                                <li>Automatic respect for the user’s <code>prefers-reduced-motion</code> setting.</li>
                            </ul>
                        </section>

                        <section>
                            <h2>Continuous Review</h2>
                            <p>
                                As placeholder content is replaced with finalized {SITE_CONFIG.name} copy, imagery, and forms, please review alt text, contrast, heading order, and keyboard interaction to keep the site accessible.
                            </p>
                        </section>

                        <section>
                            <h2>Feedback &amp; Assistance</h2>
                            <p>
                                If you encounter an accessibility barrier on this website, please contact {SITE_CONFIG.name} via the{' '}
                                <Link to="/contact/">Contact page</Link>, email{' '}
                                <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a>, or call{' '}
                                <a href="tel:9715915555">9715915555</a> / <a href="tel:9842253267">9842253267</a>.
                            </p>
                        </section>
                    </div>
                </div>
            </section>
        </>
    );
}
