/* eslint-disable */
// ZenithWay Technologies (formerly SignBridge) — zenithway.online
// Clean full-bleed kinetic hero with ClayRobot and rolling wordmark (bottom-right pitch/input removed).
"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown } from "lucide-react";
import { AnimatePresence, MotionConfig, motion, useMotionValue, useSpring, useTransform } from "framer-motion";

import ClayRobot from "@/components/originkit/ui/hero-86/clay-robot";
import { funnel, geist } from "@/components/originkit/ui/hero-86/fonts";
import { SITE_CONFIG } from "@/data/siteConfig.js";

const ROLL = [0.65, 0, 0.25, 1] as const;
const FLUID = { type: "spring" as const, bounce: 0, duration: 0.8 };
const SOFT = { type: "spring" as const, bounce: 0.12, duration: 0.9 };

const WORD_CYCLE = [
  { word: "ZENITHWAY", size: 15.6, color: "#071A3E" },
  { word: "TECH.", size: 22.4, color: "#0066CC" },
];

export default function ErrandHero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [hopKey, setHopKey] = useState(0);
  const [waveKey, setWaveKey] = useState(0);
  const [narrow, setNarrow] = useState(false);
  const [rolled, setRolled] = useState(false);
  const timerRef = useRef<number | null>(null);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 38, damping: 18, mass: 1.2 });
  const sy = useSpring(py, { stiffness: 38, damping: 18, mass: 1.2 });
  const wallX = useTransform(sx, (v) => v * -22);
  const wallY = useTransform(sy, (v) => v * -10);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      px.set(e.clientX / window.innerWidth - 0.5);
      py.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [px, py]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px)");
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Gentle wordmark roll between ZENITHWAY and SOLUTIONS every ~6s
  useEffect(() => {
    timerRef.current = window.setInterval(() => {
      setRolled(true);
      setWordIdx((prev) => (prev + 1) % WORD_CYCLE.length);
    }, 6200);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const current = WORD_CYCLE[wordIdx];

  const handleRobotTap = () => {
    setHopKey((k) => k + 1);
    setWaveKey((k) => k + 1);
  };

  return (
    <MotionConfig reducedMotion="user" transition={FLUID}>
      <div className={`er ${funnel.variable} ${geist.variable}`}>
        <motion.h1
          className="er-word"
          aria-label={`${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`}
          style={{ x: wallX, y: wallY }}
        >
          <AnimatePresence initial>
            <motion.span
              key={current.word}
              className="er-layer"
              style={{ fontSize: `${current.size}vw`, color: current.color }}
              initial="below"
              animate="shown"
              exit="above"
            >
              {current.word.split("").map((ch, i, all) => (
                <span key={i} className="er-clip" data-space={ch === " " || undefined}>
                  <motion.span
                    variants={{
                      below: { y: "108%" },
                      shown: {
                        y: "0%",
                        transition: {
                          duration: rolled ? 0.85 : 1.2,
                          delay: (rolled ? 0.08 : 0.16) + i * 0.036,
                          ease: ROLL,
                        },
                      },
                      above: {
                        y: "-108%",
                        transition: {
                          duration: 0.6,
                          delay: (all.length - 1 - i) * 0.022,
                          ease: ROLL,
                        },
                      },
                    }}
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </motion.span>
                </span>
              ))}
            </motion.span>
          </AnimatePresence>
        </motion.h1>

        <div className="er-grain" aria-hidden />

        <div className="er-stage" onClick={handleRobotTap} aria-hidden>
          <ClayRobot
            clear
            neutral
            background={{ top: "#F6F8FA", bottom: "#EAEFF4", shadow: "#18324D", shadowDepth: 36 }}
            colors={{ clay: "#F7F8FA", visor: "#18324D", eyes: "#42C4B2" }}
            scale={narrow ? 148 : 96}
            placement={narrow ? { x: 0, y: 6, angle: 0, tilt: 0 } : { x: 0, y: -4, angle: 0, tilt: 0 }}
            animate
            delay={0.75}
            response={{ hop: 6, track: "page", headTurn: 7, eyeTravel: 7, followSpeed: 6 }}
            walkSpeed={6}
            glance={6}
            advanced={{ eyeGlow: 0.6, sunAngle: 105, occlusion: 1, skyStrength: 0.95, sunStrength: 1.3, sunElevation: 28, gradientCurve: 1.3, cameraDistance: 30, shadowSoftness: 8 }}
            hopKey={hopKey}
            waveKey={waveKey}
            standAt={null}
            lookAt={null}
            style={{ aspectRatio: "auto" }}
          />
        </div>

        <motion.header
          className="er-nav"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...SOFT, delay: 0.1 }}
        >
          <nav aria-label="Hero primary links">
            <Link to="/#capabilities">Capabilities</Link>
            <Link to="/products/">Products</Link>
            <Link to="/#research">R&amp;D Lab</Link>
            <Link to="/about/">About</Link>
          </nav>
          <Link
            to="/"
            aria-label={`${SITE_CONFIG.name} home`}
            style={{ display: "inline-flex", alignItems: "center" }}
          >
            <img
              src={SITE_CONFIG.logoPath}
              alt={SITE_CONFIG.name}
              width="40"
              height="40"
              style={{ height: "40px", width: "40px", aspectRatio: "1 / 1", objectFit: "contain", mixBlendMode: "multiply" }}
            />
          </Link>
          <nav className="er-nav-end" aria-label="Hero contact links">
            <a href="tel:9715915555">9715915555</a>
            <Link to="/contact/">Contact</Link>
          </nav>
        </motion.header>

        <motion.p
          className="er-label"
          initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)", transition: { ...SOFT, delay: 1.2 } }}
        >
          ZenithWay Technologies
          <br />
          Formerly SignBridge
          <br />
          {SITE_CONFIG.tagline}
          <br />
          {SITE_CONFIG.domain}
        </motion.p>

        <motion.a
          href="#capabilities"
          className="er-scroll-cue"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0, transition: { ...SOFT, delay: 1.35 } }}
          aria-label="Scroll to explore ZenithWay Technologies"
          style={{
            position: "absolute",
            right: "40px",
            bottom: "48px",
            zIndex: 3,
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            paddingBottom: "14px",
            borderBottom: "1px solid #0C0D10",
            fontSize: "12px",
            fontWeight: 500,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#0C0D10",
            textDecoration: "none",
          }}
        >
          <span>Explore Studio</span>
          <ArrowDown size={14} aria-hidden="true" />
        </motion.a>
      </div>
    </MotionConfig>
  );
}
