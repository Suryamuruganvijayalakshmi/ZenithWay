import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// Shared hero-86 motion physics so the entire website moves as one studio system.
export const ROLL = [0.65, 0, 0.25, 1];
export const FLUID = { type: 'spring', bounce: 0, duration: 0.8 };
export const SOFT = { type: 'spring', bounce: 0.12, duration: 0.9 };

/**
 * Hairline scroll-progress bar pinned to the top edge of the viewport.
 */
export function ScrollProgressBar() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 30,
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
 * Oversized rolling wordmark / heading reveal (letter-by-letter transform clip).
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
                    style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', marginRight: '0.26em' }}
                >
                    <motion.span
                        style={{ display: 'inline-block', willChange: 'transform' }}
                        variants={{
                            hidden: { y: '108%' },
                            visible: {
                                y: '0%',
                                transition: {
                                    duration: 0.82,
                                    delay: delay + wIdx * 0.06,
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
 * Blur-to-sharp entrance wrapper matching hero-86's signature card/panel arrival.
 */
export function StudioReveal({ children, className = '', delay = 0, y = 26, as = 'div', ...props }) {
    const Tag = motion[as] || motion.div;
    return (
        <Tag
            className={className}
            initial={{ opacity: 0, y, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ ...SOFT, delay }}
            {...props}
        >
            {children}
        </Tag>
    );
}

/**
 * Animated vertical hairline rule that draws in on scroll.
 */
export function KineticRule({ className = '', color = 'var(--zw-ink)', delay = 0 }) {
    return (
        <motion.div
            className={className}
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay, ease: ROLL }}
            style={{
                height: '1px',
                backgroundColor: color,
                transformOrigin: 'left center',
                opacity: 0.18,
            }}
        />
    );
}
