import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Edit3 } from 'lucide-react';
import SeoHead from '../components/SeoHead.jsx';
import Breadcrumb from '../components/Breadcrumb.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import { KineticHeading, StudioReveal } from '../components/MotionPrimitives.jsx';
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
                        <span className="zw-eyebrow">
                            <span className="zw-eyebrow-dot" style={{ background: '#2464C8' }} aria-hidden="true" />
                            Solutions
                        </span>
                        <KineticHeading as="h1" text="Structured around real needs." className="zw-h1" />
                        <p className="zw-lead">
                            An editable framework for {SITE_CONFIG.name}’s confirmed services and product lines. All bracketed entries are intentional placeholders awaiting owner verification.
                        </p>
                    </div>
                </div>
            </section>

            <section className="zw-section" aria-labelledby="solutions-cards-heading">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">Focus Areas</span>
                        <KineticHeading id="solutions-cards-heading" text="Editable solution pillars." className="zw-h2" />
                    </div>

                    <div className="zw-grid-3">
                        {SOLUTION_SLOTS.map((slot, idx) => (
                            <StudioReveal key={slot.id} delay={idx * 0.08} className={`zw-card zw-card--accent-${slot.accent}`}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                                    <span className="zw-num-display">{slot.index}</span>
                                    <span className="zw-placeholder-badge">
                                        <Edit3 size={11} aria-hidden="true" />
                                        Placeholder
                                    </span>
                                </div>
                                <h3 className="zw-h3">{slot.title}</h3>
                                <p style={{ fontSize: '0.94rem', color: 'var(--zw-body)' }}>{slot.summary}</p>
                                <div style={{ fontSize: '0.86rem', color: 'var(--zw-muted)', paddingTop: '10px', borderTop: '1px solid var(--zw-rule)' }}>
                                    <strong style={{ color: 'var(--zw-ink)' }}>Audience:</strong> {slot.audience}
                                </div>
                                <ul className="zw-check-list">
                                    {slot.deliverables.map((item) => (
                                        <li key={item}>
                                            <CheckCircle2 size={16} aria-hidden="true" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </StudioReveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="zw-section zw-section--alt" aria-labelledby="solutions-overview-table">
                <div className="zw-container">
                    <div className="zw-section-header">
                        <span className="zw-eyebrow">At a Glance</span>
                        <KineticHeading id="solutions-overview-table" text="Engagement comparison." className="zw-h2" />
                    </div>

                    <StudioReveal className="zw-table-wrap">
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
                    </StudioReveal>

                    <div style={{ marginTop: '32px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                        <Link to="/approach" className="zw-btn zw-btn--secondary">
                            <span>See How We Deliver</span>
                            <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                        <Link to="/contact" className="zw-btn zw-btn--primary">
                            <span>Discuss Your Needs</span>
                            <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            <CtaBanner />
        </>
    );
}
