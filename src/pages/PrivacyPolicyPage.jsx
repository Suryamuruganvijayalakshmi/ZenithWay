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
                            Effective Date: {SITE_CONFIG.legalEffectiveDate} · Entity: {SITE_CONFIG.name}
                        </p>
                    </div>
                </div>
            </section>

            <section className="zw-section">
                <div className="zw-container">
                    <div className="zw-alert zw-alert--warning" style={{ maxWidth: '78ch', marginBottom: '32px' }}>
                        <strong>Review before publishing:</strong> This Privacy Policy is a draft template for {SITE_CONFIG.name} ({SITE_CONFIG.domain}). Replace remaining bracketed placeholders and confirm compliance with applicable privacy laws.
                    </div>

                    <div className="zw-prose">
                        <section>
                            <h2>1. Overview</h2>
                            <p>
                                This Privacy Policy describes how {SITE_CONFIG.name} (formerly {SITE_CONFIG.formerName}) handles information submitted through {SITE_CONFIG.domain}.
                            </p>
                        </section>

                        <section>
                            <h2>2. Information You Provide</h2>
                            <p>
                                When using the contact form or contacting us directly, you may provide your name, email address, phone number, organization, inquiry topic, and message. Where an online submission backend is not active, the form prepares a message for you to send from your own email app rather than storing data on a backend server.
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
                            <h2>4. Cookies, Analytics &amp; Checkout</h2>
                            <p>
                                No third-party marketing trackers are bundled in this website. When you choose to order an NFC Smart Card, Razorpay’s standard checkout script is loaded solely to process that payment. [Confirm whether any additional analytics or cookies are enabled.]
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
