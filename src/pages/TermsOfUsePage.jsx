import React from 'react';
import SeoHead from '../components/SeoHead.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import { PAGE_META } from '../data/contentData.js';
import { SITE_CONFIG } from '../data/siteConfig.js';

export default function TermsOfUsePage() {
    return (
        <>
            <SeoHead {...PAGE_META.terms} />

            <section className="zw-page-hero">
                <div className="zw-container">
                    <Breadcrumb current="Terms of Use" />
                    <div className="zw-page-hero__content">
                        <span className="zw-eyebrow">Legal · Draft Template</span>
                        <h1 className="zw-h1">Terms of Use</h1>
                        <p className="zw-lead">
                            Effective Date: {SITE_CONFIG.legalEffectiveDate} · Entity: {SITE_CONFIG.name}
                        </p>
                    </div>
                </div>
            </section>

            <section className="zw-section">
                <div className="zw-container">
                    <div className="zw-alert zw-alert--warning" style={{ maxWidth: '78ch', marginBottom: '32px' }}>
                        <strong>Review before publishing:</strong> These Terms of Use are a draft template for {SITE_CONFIG.name}. Confirm the effective date, jurisdiction, and final wording with qualified legal counsel prior to launch.
                    </div>

                    <div className="zw-prose">
                        <section>
                            <h2>1. Acceptance of Terms</h2>
                            <p>
                                By accessing the {SITE_CONFIG.name} website at {SITE_CONFIG.domain}, you agree to these Terms of Use and all applicable laws.
                            </p>
                        </section>

                        <section>
                            <h2>2. Website Information</h2>
                            <p>
                                Content on this website is provided for general informational purposes. Offerings, timelines, and engagements are governed only by separate written agreements executed with {SITE_CONFIG.name}.
                            </p>
                        </section>

                        <section>
                            <h2>3. Intellectual Property</h2>
                            <p>
                                The {SITE_CONFIG.name} name, approved logo, original page layouts, and custom graphics are reserved for {SITE_CONFIG.name}. Unlawful reproduction or misrepresentation is prohibited.
                            </p>
                        </section>

                        <section>
                            <h2>4. Acceptable Use</h2>
                            <ul>
                                <li>Do not attempt to disrupt website availability, security headers, or form endpoints.</li>
                                <li>Do not submit automated spam or malicious payloads through any form.</li>
                            </ul>
                        </section>

                        <section>
                            <h2>5. Governing Law</h2>
                            <p>
                                These Terms are governed by the laws of {SITE_CONFIG.jurisdiction}, without regard to conflict-of-law principles.
                            </p>
                        </section>

                        <section>
                            <h2>6. Contact</h2>
                            <p>
                                {SITE_CONFIG.name}<br />
                                Email: <a href={`mailto:${SITE_CONFIG.contact.email}`}>{SITE_CONFIG.contact.email}</a><br />
                                Phone: <a href="tel:9715915555">9715915555</a>, <a href="tel:9842253267">9842253267</a><br />
                                Address: {SITE_CONFIG.contact.address}
                            </p>
                        </section>
                    </div>
                </div>
            </section>
        </>
    );
}
