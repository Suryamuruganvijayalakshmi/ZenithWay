import React from 'react';
import SeoHead from '../components/SeoHead.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import { PAGE_META } from '../data/contentData.js';
import { SITE_CONFIG } from '../data/siteConfig.js';

export default function PrivacyPolicyPage() {
    return (
        <>
            <SeoHead {...PAGE_META.privacy} />

            <section className="zw-page-hero">
                <div className="zw-container">
                    <Breadcrumb current="Privacy Policy" />
                    <div className="zw-page-hero__content">
                        <span className="zw-eyebrow">Legal · Draft Template</span>
                        <h1 className="zw-h1">Privacy Policy</h1>
                        <p className="zw-lead">
                            Effective Date: {SITE_CONFIG.legalEffectiveDate} · Entity: {SITE_CONFIG.legalName}
                        </p>
                    </div>
                </div>
            </section>

            <section className="zw-section">
                <div className="zw-container">
                    <div className="zw-alert zw-alert--warning" style={{ maxWidth: '78ch', marginBottom: '32px' }}>
                        <strong>Review before publishing:</strong> This Privacy Policy is a clean draft template for {SITE_CONFIG.name}. Replace all bracketed placeholders and have legal counsel verify compliance with applicable privacy laws in your jurisdiction.
                    </div>

                    <div className="zw-prose">
                        <section>
                            <h2>1. Overview</h2>
                            <p>
                                This Privacy Policy describes how {SITE_CONFIG.name} ({SITE_CONFIG.legalName}) handles information submitted through {SITE_CONFIG.siteUrl}.
                            </p>
                        </section>

                        <section>
                            <h2>2. Information You Provide</h2>
                            <p>
                                When using the contact form once connected to a live endpoint, you may provide your name, email address, organization, inquiry topic, and message. This website preview does not transmit form submissions to a third-party backend unless <code>VITE_CONTACT_ENDPOINT</code> is configured by the site owner.
                            </p>
                        </section>

                        <section>
                            <h2>3. How Information Is Used</h2>
                            <ul>
                                <li>To respond to inquiries and follow-up correspondence.</li>
                                <li>To evaluate accessibility feedback or website issues.</li>
                                <li>[Add any additional verified operational purposes, if applicable.]</li>
                            </ul>
                        </section>

                        <section>
                            <h2>4. Cookies &amp; Analytics</h2>
                            <p>
                                [Document clearly whether analytics, cookies, or tracking scripts are enabled. No third-party marketing trackers or payment scripts are bundled in this base build.]
                            </p>
                        </section>

                        <section>
                            <h2>5. Data Retention &amp; Security</h2>
                            <p>
                                [Specify retention periods and storage practices once your contact form backend and hosting provider settings are finalized.]
                            </p>
                        </section>

                        <section>
                            <h2>6. Contact for Privacy Requests</h2>
                            <p>
                                Questions or data requests may be directed to:<br />
                                Email: {SITE_CONFIG.contact.email}<br />
                                Address: {SITE_CONFIG.contact.address}
                            </p>
                        </section>
                    </div>
                </div>
            </section>
        </>
    );
}
