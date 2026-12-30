import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Edit3 } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import { PAGE_META, SOLUTION_SLOTS } from '../data/contentData.js';
import { SITE_CONFIG } from '../data/siteConfig.js';

export default function SolutionsPage() {
    return (
        <>
            <SeoHead {...PAGE_META.solutions} />

            <section className="zw-page-hero">
                <div className="zw-container">
                    <Breadcrumb current="Solutions" />
                    <div className="zw-page-hero__content">
                        <span className="zw-eyebrow">Solutions</span>
                        <h1 className="zw-h1">
                            Structured offerings designed around real needs.
                        </h1>
                        <p className="zw-lead">
                            This page presents a clean, editable framework for {SITE_CONFIG.name}’s confirmed services and product lines. All bracketed entries should be finalized by the site owner prior to launch.
                        </p>
                    </div>
                </div>
            </section>

            <section className="zw-section" aria-labelledby="solutions-cards-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">Focus Areas</span>
                        <h2 id="solutions-cards-heading" className="zw-h2">
                            Editable solution pillars
                        </h2>
                        <p className="zw-lead">
                            Add, rename, or remove pillars in <code>src/data/contentData.js</code> to match the exact portfolio confirmed by {SITE_CONFIG.name}.
                        </p>
                    </div>

                    <div className="zw-grid-3">
                        {SOLUTION_SLOTS.map((slot) => (
                            <article
                                key={slot.id}
                                className={`zw-card zw-card--accent-${slot.accent}`}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                                    <span className="zw-step-number">{slot.index}</span>
                                    <span className="zw-placeholder-badge">
                                        <Edit3 size={11} aria-hidden="true" />
                                        Placeholder
                                    </span>
                                </div>
                                <h3 className="zw-h3">{slot.title}</h3>
                                <p style={{ fontSize: '0.94rem', color: 'var(--zw-body)' }}>{slot.summary}</p>
                                <div style={{ fontSize: '0.86rem', color: 'var(--zw-muted)', paddingTop: '8px', borderTop: '1px solid var(--zw-border)' }}>
                                    <strong style={{ color: 'var(--zw-navy)' }}>Audience:</strong> {slot.audience}
                                </div>
                                <ul className="zw-check-list">
                                    {slot.deliverables.map((item) => (
                                        <li key={item}>
                                            <CheckCircle2 size={16} aria-hidden="true" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Comparison Matrix */}
            <section className="zw-section zw-section--mist" aria-labelledby="solutions-overview-table">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">At a Glance</span>
                        <h2 id="solutions-overview-table" className="zw-h2">
                            Engagement comparison framework
                        </h2>
                        <p className="zw-lead">
                            Complete each row with confirmed scope, timeline, and delivery format once defined.
                        </p>
                    </div>

                    <div className="zw-table-wrap">
                        <table className="zw-table">
                            <thead>
                                <tr>
                                    <th scope="col">Pillar</th>
                                    <th scope="col">Primary Focus</th>
                                    <th scope="col">Intended Audience</th>
                                    <th scope="col">Engagement Format</th>
                                </tr>
                            </thead>
                            <tbody>
                                {SOLUTION_SLOTS.map((slot) => (
                                    <tr key={slot.id}>
                                        <td><strong>{slot.title}</strong></td>
                                        <td>{slot.summary}</td>
                                        <td>{slot.audience}</td>
                                        <td>[Specify: advisory, project, or ongoing]</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div style={{ marginTop: '28px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                        <Link to="/approach" className="zw-btn zw-btn--secondary">
                            <span>See How We Deliver</span>
                            <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                        <Link to="/contact" className="zw-btn zw-btn--primary">
                            <span>Discuss Your Needs</span>
                            <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            <CtaBanner />
        </>
    );
}
