import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Terminal,
    Cpu,
    Cloud,
    Radio,
    Activity,
    Rocket,
    ArrowRight,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { CAPABILITIES } from '../data/contentData.js';
import { ROLL, SOFT } from './MotionPrimitives.jsx';

const CAP_ICONS = {
    software: Terminal,
    ai: Cpu,
    cloud: Cloud,
    iot: Radio,
    data: Activity,
    product: Rocket,
};

function SoftwareGraphic() {
    const layers = [
        { y: 28, w: 180, label: 'UI Layer', fill: '#0066CC' },
        { y: 74, w: 220, label: 'API Layer', fill: '#071A3E' },
        { y: 120, w: 196, label: 'Data Store', fill: '#0080E6' },
    ];
    return (
        <svg viewBox="0 0 320 180" className="zw-motion-svg" aria-hidden="true">
            <defs>
                <linearGradient id="zw-sw-beam" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
                    <stop offset="50%" stopColor="#F59E0B" stopOpacity="1" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                </linearGradient>
            </defs>
            {layers.map((layer, i) => (
                <g key={layer.label}>
                    <motion.rect
                        x={(320 - layer.w) / 2}
                        y={layer.y}
                        width={layer.w}
                        height="30"
                        rx="8"
                        fill={layer.fill}
                        initial={{ opacity: 0, x: i % 2 === 0 ? -18 : 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.45, delay: i * 0.08, ease: ROLL }}
                    />
                    <motion.text
                        x="160"
                        y={layer.y + 19}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="10"
                        fontWeight="600"
                        letterSpacing="1.2"
                        style={{ textTransform: 'uppercase' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.95 }}
                        transition={{ delay: 0.18 + i * 0.08 }}
                    >
                        {layer.label}
                    </motion.text>
                </g>
            ))}
            {[58, 104].map((y, idx) => (
                <motion.line
                    key={y}
                    x1="160"
                    y1={y}
                    x2="160"
                    y2={y + 16}
                    stroke="#F59E0B"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    animate={{ strokeDashoffset: [8, 0] }}
                    transition={{ duration: 0.9, repeat: Infinity, ease: 'linear', delay: idx * 0.2 }}
                />
            ))}
            <motion.circle
                cx="160"
                cy="43"
                r="4"
                fill="#F59E0B"
                animate={{ cy: [43, 89, 135, 89, 43], opacity: [0.95, 1, 0.95, 1, 0.95] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            />
        </svg>
    );
}

function AiGraphic() {
    const input = [42, 90, 138];
    const hidden = [30, 70, 110, 150];
    const output = [64, 116];

    return (
        <svg viewBox="0 0 320 180" className="zw-motion-svg" aria-hidden="true">
            {input.map((y1, i) =>
                hidden.map((y2, j) => (
                    <motion.line
                        key={`ih-${i}-${j}`}
                        x1="68"
                        y1={y1}
                        x2="160"
                        y2={y2}
                        stroke="rgba(56,189,248,0.28)"
                        strokeWidth="1.2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.55, delay: (i + j) * 0.03 }}
                    />
                ))
            )}
            {hidden.map((y1, i) =>
                output.map((y2, j) => (
                    <motion.line
                        key={`ho-${i}-${j}`}
                        x1="160"
                        y1={y1}
                        x2="252"
                        y2={y2}
                        stroke="rgba(245,158,11,0.34)"
                        strokeWidth="1.2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.55, delay: 0.15 + (i + j) * 0.03 }}
                    />
                ))
            )}
            <motion.circle
                cx="68"
                cy="90"
                r="4"
                fill="#F59E0B"
                animate={{ cx: [68, 160, 252], cy: [90, 70, 64] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
                cx="68"
                cy="138"
                r="3.5"
                fill="#38BDF8"
                animate={{ cx: [68, 160, 252], cy: [138, 110, 116] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
            />
            {input.map((y, i) => (
                <motion.circle
                    key={`in-${i}`}
                    cx="68"
                    cy={y}
                    r="8"
                    fill="#071A3E"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    animate={{ scale: [1, 1.16, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.35 }}
                />
            ))}
            {hidden.map((y, i) => (
                <motion.circle
                    key={`hd-${i}`}
                    cx="160"
                    cy={y}
                    r="7"
                    fill="#0066CC"
                    stroke="#FFFFFF"
                    strokeWidth="1.6"
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    animate={{ scale: [1, 1.18, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity, delay: 0.2 + i * 0.25 }}
                />
            ))}
            {output.map((y, i) => (
                <motion.circle
                    key={`out-${i}`}
                    cx="252"
                    cy={y}
                    r="9"
                    fill="#F59E0B"
                    stroke="#071A3E"
                    strokeWidth="2"
                    style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    animate={{ scale: [1, 1.18, 1] }}
                    transition={{ duration: 2.6, repeat: Infinity, delay: 0.4 + i * 0.4 }}
                />
            ))}
        </svg>
    );
}

function CloudGraphic() {
    const nodes = [
        { cx: 74, cy: 52 },
        { cx: 246, cy: 52 },
        { cx: 68, cy: 132 },
        { cx: 252, cy: 132 },
    ];
    return (
        <svg viewBox="0 0 320 180" className="zw-motion-svg" aria-hidden="true">
            <motion.circle
                cx="160"
                cy="90"
                r="52"
                fill="none"
                stroke="rgba(0,102,204,0.22)"
                strokeDasharray="6 6"
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '160px 90px' }}
            />
            {nodes.map((n, i) => (
                <g key={i}>
                    <motion.line
                        x1="160"
                        y1="90"
                        x2={n.cx}
                        y2={n.cy}
                        stroke="#0080E6"
                        strokeWidth="1.6"
                        strokeDasharray="4 4"
                        animate={{ strokeDashoffset: [0, -16] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: 'linear', delay: i * 0.15 }}
                    />
                    <motion.circle
                        cx={n.cx}
                        cy={n.cy}
                        r="10"
                        fill="#FFFFFF"
                        stroke="#071A3E"
                        strokeWidth="2"
                        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                        animate={{ scale: [1, 1.15, 1] }}
                        transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.35 }}
                    />
                    <circle cx={n.cx} cy={n.cy} r="3" fill="#0066CC" />
                </g>
            ))}
            <motion.circle
                cx="160"
                cy="90"
                r="28"
                fill="#071A3E"
                stroke="#38BDF8"
                strokeWidth="2"
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
            <text x="160" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" letterSpacing="1.2">
                CLOUD
            </text>
        </svg>
    );
}

function IotGraphic() {
    const pins = [58, 78, 98, 118];
    return (
        <svg viewBox="0 0 320 180" className="zw-motion-svg" aria-hidden="true">
            {pins.map((y) => (
                <g key={y}>
                    <line x1="92" y1={y} x2="112" y2={y} stroke="#071A3E" strokeWidth="3" strokeLinecap="round" />
                    <line x1="208" y1={y} x2="228" y2={y} stroke="#071A3E" strokeWidth="3" strokeLinecap="round" />
                </g>
            ))}
            <rect x="112" y="42" width="96" height="96" rx="14" fill="#071A3E" stroke="#0066CC" strokeWidth="2.5" />
            <rect x="130" y="60" width="60" height="60" rx="8" fill="#0E2A5C" stroke="rgba(56,189,248,0.45)" strokeWidth="1.2" />
            <motion.circle
                cx="160"
                cy="90"
                r="8"
                fill="#F59E0B"
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                animate={{ scale: [1, 1.35, 1], opacity: [1, 0.55, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            {[40, 58, 76].map((r, i) => (
                <motion.path
                    key={r}
                    d={`M ${222 + i * 10} ${74 - i * 8} A ${r} ${r} 0 0 1 ${222 + i * 10} ${106 + i * 8}`}
                    fill="none"
                    stroke="#0080E6"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ opacity: 0.15 }}
                    animate={{ opacity: [0.15, 0.95, 0.15] }}
                    transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.25 }}
                />
            ))}
        </svg>
    );
}

function SignalGraphic() {
    const bars = [26, 44, 72, 54, 92, 68, 108, 74, 52, 86, 60, 38, 66, 48, 30];
    return (
        <svg viewBox="0 0 320 180" className="zw-motion-svg" aria-hidden="true">
            <line x1="28" y1="142" x2="292" y2="142" stroke="rgba(7,26,62,0.18)" strokeWidth="1.5" />
            {bars.map((h, i) => {
                const x = 38 + i * 17;
                const fill = i === 6 ? '#F59E0B' : i % 3 === 0 ? '#071A3E' : '#0066CC';
                return (
                    <motion.rect
                        key={i}
                        x={x}
                        y={142 - h}
                        width="10"
                        height={h}
                        rx="4"
                        fill={fill}
                        style={{ transformOrigin: `${x + 5}px 142px` }}
                        animate={{ scaleY: [0.45, 1, 0.62, 0.92, 0.45] }}
                        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut', delay: i * 0.08 }}
                    />
                );
            })}
            <motion.path
                d="M 28 96 Q 62 34 96 96 T 164 96 T 232 96 T 292 96"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: ROLL }}
            />
        </svg>
    );
}

function ProductGraphic() {
    const milestones = [
        { cx: 56, cy: 132, label: 'Idea' },
        { cx: 126, cy: 98, label: 'Proto' },
        { cx: 196, cy: 68, label: 'MVP' },
        { cx: 266, cy: 40, label: 'Live' },
    ];
    return (
        <svg viewBox="0 0 320 180" className="zw-motion-svg" aria-hidden="true">
            <motion.path
                d="M 56 132 Q 112 108 126 98 T 196 68 T 266 40"
                fill="none"
                stroke="#0066CC"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.0, ease: ROLL }}
            />
            {milestones.map((m, i) => (
                <g key={m.label}>
                    <motion.circle
                        cx={m.cx}
                        cy={m.cy}
                        r={i === 3 ? 11 : 8}
                        fill={i === 3 ? '#F59E0B' : '#071A3E'}
                        stroke="#FFFFFF"
                        strokeWidth="2.2"
                        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 + i * 0.16, type: 'spring', stiffness: 320, damping: 20 }}
                    />
                    <text
                        x={m.cx}
                        y={m.cy + 26}
                        textAnchor="middle"
                        fill="#071A3E"
                        fontSize="10"
                        fontWeight="600"
                        letterSpacing="0.8"
                    >
                        {m.label}
                    </text>
                </g>
            ))}
            <motion.path
                d="M 266 18 L 269 27 L 278 30 L 269 33 L 266 42 L 263 33 L 254 30 L 263 27 Z"
                fill="#F59E0B"
                animate={{ scale: [0.85, 1.2, 0.85], rotate: [0, 15, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: '266px 30px' }}
            />
        </svg>
    );
}

const CAP_GRAPHICS = {
    software: SoftwareGraphic,
    ai: AiGraphic,
    cloud: CloudGraphic,
    iot: IotGraphic,
    data: SignalGraphic,
    product: ProductGraphic,
};

export default function CapabilitiesShowcase() {
    const [activeIdx, setActiveIdx] = useState(0);
    const active = CAPABILITIES[activeIdx];
    const ActiveIcon = CAP_ICONS[active.id] || Terminal;
    const ActiveGraphic = CAP_GRAPHICS[active.id] || SoftwareGraphic;

    const handleKeyDown = (e, idx) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            setActiveIdx((idx + 1) % CAPABILITIES.length);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            setActiveIdx((idx - 1 + CAPABILITIES.length) % CAPABILITIES.length);
        }
    };

    return (
        <div className="zw-cap-console">
            <div className="zw-cap-rail" role="tablist" aria-label="Core engineering capabilities">
                {CAPABILITIES.map((cap, idx) => {
                    const Icon = CAP_ICONS[cap.id] || Terminal;
                    const isActive = idx === activeIdx;
                    return (
                        <button
                            key={cap.id}
                            type="button"
                            role="tab"
                            id={`cap-tab-${cap.id}`}
                            aria-selected={isActive}
                            aria-controls={`cap-panel-${cap.id}`}
                            className={`zw-cap-rail__item ${isActive ? 'is-active' : ''}`}
                            onClick={() => setActiveIdx(idx)}
                            onKeyDown={(e) => handleKeyDown(e, idx)}
                        >
                            {isActive && (
                                <motion.span
                                    layoutId="cap-rail-indicator"
                                    className="zw-cap-rail__bg"
                                    transition={SOFT}
                                    aria-hidden="true"
                                />
                            )}
                            <span className="zw-cap-rail__num">{cap.num}</span>
                            <span className="zw-cap-rail__icon" aria-hidden="true">
                                <Icon size={17} />
                            </span>
                            <span className="zw-cap-rail__title">{cap.title}</span>
                            <ArrowRight size={15} className="zw-cap-rail__arrow" aria-hidden="true" />
                        </button>
                    );
                })}
            </div>

            <div className="zw-cap-stage">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={active.id}
                        role="tabpanel"
                        id={`cap-panel-${active.id}`}
                        aria-labelledby={`cap-tab-${active.id}`}
                        className="zw-cap-panel"
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.34, ease: ROLL }}
                    >
                        <div className="zw-cap-panel__visual">
                            <ActiveGraphic />
                        </div>

                        <div className="zw-cap-panel__body">
                            <div className="zw-cap-panel__meta">
                                <span className="zw-badge zw-badge--blue">
                                    <ActiveIcon size={13} aria-hidden="true" />
                                    {active.num} / 0{CAPABILITIES.length}
                                </span>
                                <div className="zw-cap-controls">
                                    <button
                                        type="button"
                                        className="zw-round-btn"
                                        aria-label="Previous capability"
                                        onClick={() => setActiveIdx((activeIdx - 1 + CAPABILITIES.length) % CAPABILITIES.length)}
                                    >
                                        <ChevronLeft size={16} aria-hidden="true" />
                                    </button>
                                    <button
                                        type="button"
                                        className="zw-round-btn"
                                        aria-label="Next capability"
                                        onClick={() => setActiveIdx((activeIdx + 1) % CAPABILITIES.length)}
                                    >
                                        <ChevronRight size={16} aria-hidden="true" />
                                    </button>
                                </div>
                            </div>

                            <h3 className="zw-h2" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>
                                {active.title}
                            </h3>
                            <p style={{ color: 'var(--zw-body)', fontSize: '1rem', maxWidth: '58ch' }}>
                                {active.desc}
                            </p>

                            <div className="zw-tag-row">
                                {active.tags.map((tag, i) => (
                                    <motion.span
                                        key={tag}
                                        className="zw-tag"
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3, delay: 0.08 + i * 0.04, ease: ROLL }}
                                    >
                                        {tag}
                                    </motion.span>
                                ))}
                            </div>

                            <div style={{ marginTop: '6px' }}>
                                <Link to="/solutions/" className="zw-text-link">
                                    <span>View all capabilities</span>
                                    <ArrowRight size={14} aria-hidden="true" />
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
