import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

// Calibrated executive motion curves — crisp acceleration, clean settle, zero mush.
export const ROLL = [0.22, 1, 0.36, 1];
export const FLUID = { type: 'spring', stiffness: 320, damping: 32, mass: 0.9 };
export const SOFT = { type: 'spring', stiffness: 260, damping: 28, mass: 0.95 };

/**
 * Hairline scroll-progress bar pinned to the top edge of the viewport.
 */
export function ScrollProgressBar() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 200,
        damping: 32,
        restDelta: 0.001,
    });

    return (
        <motion.div
            className="zw-scroll-progress"
            style={{ scaleX }}
            aria-hidden="true"
        />
    );
}

/**
 * Crisp word-by-word masked reveal for section headlines.
 */
export function KineticHeading({ as = 'h2', text, className = '', id, delay = 0 }) {
    const Tag = motion[as] || motion.h2;
    const words = text.split(' ');

    return (
        <Tag
            id={id}
            className={className}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            aria-label={text}
        >
            {words.map((word, wIdx) => (
                <span
                    key={`${word}-${wIdx}`}
                    aria-hidden="true"
                    style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', marginRight: '0.25em', paddingBottom: '0.04em' }}
                >
                    <motion.span
                        style={{ display: 'inline-block', willChange: 'transform' }}
                        variants={{
                            hidden: { y: '106%', opacity: 0.1 },
                            visible: {
                                y: '0%',
                                opacity: 1,
                                transition: {
                                    duration: 0.72,
                                    delay: delay + wIdx * 0.055,
                                    ease: ROLL,
                                },
                            },
                        }}
                    >
                        {word}
                    </motion.span>
                </span>
            ))}
        </Tag>
    );
}

/**
 * Clean upward entrance with subtle blur clear for cards and copy blocks.
 */
export function StudioReveal({ children, className = '', delay = 0, y = 24, as = 'div', ...props }) {
    const Tag = motion[as] || motion.div;
    return (
        <Tag
            className={className}
            initial={{ opacity: 0, y, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, delay, ease: ROLL }}
            {...props}
        >
            {children}
        </Tag>
    );
}

/**
 * Executive cursor-tracking spotlight card (updates CSS vars directly — zero React re-renders).
 */
export function SpotlightCard({ children, className = '', delay = 0, style = {}, ...props }) {
    const handlePointerMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };

    return (
        <motion.div
            className={`zw-spotlight-card ${className}`}
            style={style}
            onPointerMove={handlePointerMove}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.58, delay, ease: ROLL }}
            {...props}
        >
            {children}
        </motion.div>
    );
}

/**
 * Scroll-linked parallax frame for product mockups and editorial visuals.
 */
export function ParallaxFrame({ children, className = '', offset = 24 }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });
    const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.975, 1.02, 0.99]);

    return (
        <div ref={ref} className={className} style={{ overflow: 'hidden' }}>
            <motion.div style={{ y, scale, width: '100%', height: '100%', willChange: 'transform' }}>
                {children}
            </motion.div>
        </div>
    );
}

/**
 * Scroll-linked drifting wordmark for high-craft footer depth.
 */
export function ParallaxWordmark({ text, className = '' }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end end'],
    });
    const x = useTransform(scrollYProgress, [0, 1], [-28, 0]);
    const opacity = useTransform(scrollYProgress, [0, 0.85], [0.35, 1]);

    return (
        <div ref={ref} style={{ overflow: 'hidden' }} aria-hidden="true">
            <motion.p className={className} style={{ x, opacity, willChange: 'transform, opacity' }}>
                {text}
            </motion.p>
        </div>
    );
}

/**
 * Subtle rotating geometric orbit rings for dark navy editorial banners.
 */
export function AmbientOrbitRing({ className = '' }) {
    return (
        <>
            <motion.div
                className={`zw-ambient-orbit ${className}`}
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 52, repeat: Infinity, ease: 'linear' }}
            >
                <span className="zw-ambient-orbit__dot zw-ambient-orbit__dot--blue" />
                <span className="zw-ambient-orbit__dot zw-ambient-orbit__dot--amber" />
            </motion.div>
            <motion.div
                className="zw-ambient-orbit zw-ambient-orbit--inner"
                aria-hidden="true"
                animate={{ rotate: -360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            />
        </>
    );
}

/**
 * Animated horizontal hairline rule that draws in on scroll.
 */
export function KineticRule({ className = '', color = 'var(--zw-navy)', delay = 0 }) {
    return (
        <motion.div
            className={className}
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, delay, ease: ROLL }}
            style={{
                height: '1px',
                backgroundColor: color,
                transformOrigin: 'left center',
                opacity: 0.16,
            }}
        />
    );
}
