/* eslint-disable */
// Adapted for ZenithWay Solutions (formerly SignBridge) — zenithway.online
"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion, useMotionValue, useSpring, useTransform } from "framer-motion";

import ClayRobot from "@/components/originkit/ui/hero-86/clay-robot";
import { funnel, geist } from "@/components/originkit/ui/hero-86/fonts";
import { SITE_CONFIG } from "@/data/siteConfig.js";

const ROLL = [0.65, 0, 0.25, 1] as const;
const FLUID = { type: "spring" as const, bounce: 0, duration: 0.8 };
const SOFT = { type: "spring" as const, bounce: 0.12, duration: 0.9 };

type Line = { who: "user" | "zenith"; text: string };
type TopicFlow = { ask: string; subject: string; result: string; resultSub: string; lines: Line[] };

const FLOWS: TopicFlow[] = [
  {
    ask: "How do I reach you?",
    subject: "Direct Contact · Erode",
    result: "9715915555 · 9842253267",
    resultSub: "signbridge.aiauto@gmail.com",
    lines: [
      { who: "user", text: "How can I contact ZenithWay Solutions?" },
      { who: "zenith", text: "Call us directly at 9715915555 or 9842253267." },
      { who: "zenith", text: "Or email signbridge.aiauto@gmail.com anytime." },
      { who: "zenith", text: "Office: 188/2, Kokkarayanpettai, Pappalayam, Erode." },
    ],
  },
  {
    ask: "What happened to SignBridge?",
    subject: "Brand Transition",
    result: "Now ZenithWay Solutions",
    resultSub: "Official domain: zenithway.online",
    lines: [
      { who: "user", text: "Is this still the same team from SignBridge?" },
      { who: "zenith", text: "Yes. ZenithWay Solutions, formerly SignBridge." },
      { who: "zenith", text: "Our official website has moved to zenithway.online." },
      { who: "zenith", text: "Phone numbers, email, and Erode address stay the same." },
    ],
  },
  {
    ask: "How do we get started?",
    subject: "Our Four-Step Approach",
    result: "Discover → Plan → Execute",
    resultSub: "Followed by ongoing review & support",
    lines: [
      { who: "user", text: "How does working with ZenithWay Solutions begin?" },
      { who: "zenith", text: "Step 01 — Discover goals, audience, and requirements." },
      { who: "zenith", text: "Step 02 — Plan clear milestones and ownership." },
      { who: "zenith", text: "Step 03 & 04 — Execute, review, and support forward." },
    ],
  },
];

type Phase = "idle" | "connecting" | "reviewing" | "responding" | "done";

const CONNECT_FOR = 750;
const REVIEW_FOR = 1400;
const LINE_EVERY = 900;
const TYPING_FOR = 400;

// Brand-aligned kinetic wordmark states using ZenithWay's navy, blue, teal, and gold palette.
const WORDS: Record<Phase, { word: string; size: number; color: string; label: string }> = {
  idle: { word: "ZENITHWAY", size: 15.6, color: "#18324D", label: "" },
  connecting: { word: "CONNECTING", size: 14.2, color: "#2464C8", label: "Connecting" },
  reviewing: { word: "ZENITHWAY", size: 15.6, color: "#0D8A82", label: "Reviewing" },
  responding: { word: "SOLUTIONS", size: 15.2, color: "#18324D", label: "Responding" },
  done: { word: "READY.", size: 22.8, color: "#0D8A82", label: "Ready" },
};
const STEPS: Phase[] = ["connecting", "reviewing", "responding", "done"];

const pad = (n: number) => String(n).padStart(2, "0");
const clock = (s: number) => `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}`;

export default function ErrandHero() {
  const [text, setText] = useState("");
  const [flow, setFlow] = useState<TopicFlow | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [elapsed, setElapsed] = useState(0);
  const [shown, setShown] = useState(0);
  const [writing, setWriting] = useState(-1);
  const [hopKey, setHopKey] = useState(0);
  const [waveKey, setWaveKey] = useState(0);
  const [typing, setTyping] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const timers = useRef<number[]>([]);
  const [rolled, setRolled] = useState(false);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 38, damping: 18, mass: 1.2 });
  const sy = useSpring(py, { stiffness: 38, damping: 18, mass: 1.2 });
  const wallX = useTransform(sx, (v) => v * -22);
  const wallY = useTransform(sy, (v) => v * -10);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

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

  useEffect(() => {
    if (phase === "idle" || phase === "done") return;
    const start = performance.now();
    const id = setInterval(() => setElapsed(Math.floor((performance.now() - start) / 1000)), 250);
    return () => clearInterval(id);
  }, [phase]);

  function run(selected: TopicFlow) {
    timers.current.forEach(clearTimeout);
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
    setFlow(selected);
    setText(selected.ask);
    setElapsed(0);
    setShown(0);
    setWriting(-1);
    setPhase("connecting");
    setRolled(true);
    setHopKey((k) => k + 1);
    const respondAt = CONNECT_FOR + REVIEW_FOR;
    at(CONNECT_FOR, () => setPhase("reviewing"));
    at(respondAt, () => setPhase("responding"));
    selected.lines.forEach((_, i) => {
      const lands = respondAt + 150 + TYPING_FOR + i * LINE_EVERY;
      at(lands - TYPING_FOR, () => setWriting(i));
      at(lands, () => {
        setShown(i + 1);
        setWriting(-1);
      });
    });
    const end = respondAt + 450 + TYPING_FOR + (selected.lines.length - 1) * LINE_EVERY;
    at(end, () => {
      setPhase("done");
      setWaveKey((k) => k + 1);
    });
    at(end + 1100, () => setHopKey((k) => k + 1));
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const ask = text.trim();
    if (!ask || busy) return;
    const preset = FLOWS.find((f) => f.ask.toLowerCase() === ask.toLowerCase());
    run(
      preset ?? {
        ask,
        subject: "Inquiry Preview · zenithway.online",
        result: "Ready to email ZenithWay",
        resultSub: SITE_CONFIG.contact.email,
        lines: [
          { who: "user", text: ask },
          { who: "zenith", text: "Thanks for reaching out to ZenithWay Solutions." },
          { who: "zenith", text: `Email us at ${SITE_CONFIG.contact.email} to follow up.` },
          { who: "zenith", text: "Or call 9715915555 / 9842253267 in Erode." },
        ],
      },
    );
  }

  function reset() {
    timers.current.forEach(clearTimeout);
    setPhase("idle");
    setFlow(null);
    setText("");
  }

  const busy = phase === "connecting" || phase === "reviewing" || phase === "responding";
  const isActive = phase !== "idle";
  const tone = WORDS[phase].color;
  const step = STEPS.indexOf(phase);
  const mailtoHref = flow
    ? `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
        `ZenithWay Solutions Inquiry: ${flow.ask}`
      )}&body=${encodeURIComponent(
        `Hello ZenithWay Solutions,\n\nI'd like to ask about:\n${flow.ask}\n\nSent from ${SITE_CONFIG.domain}`
      )}`
    : `mailto:${SITE_CONFIG.contact.email}`;

  return (
    <MotionConfig reducedMotion="user" transition={FLUID}>
      <div className={`er ${funnel.variable} ${geist.variable}`} data-call={isActive}>
        <motion.h1
          className="er-word"
          aria-label={`${SITE_CONFIG.name}: ${WORDS[phase].word.toLowerCase()}`}
          style={{ x: wallX, y: wallY }}
        >
          <AnimatePresence initial>
            <motion.span
              key={phase}
              className="er-layer"
              style={{ fontSize: `${WORDS[phase].size}vw`, color: WORDS[phase].color }}
              initial="below"
              animate="shown"
              exit="above"
            >
              {WORDS[phase].word.split("").map((ch, i, all) => (
                <span key={i} className="er-clip" data-space={ch === " " || undefined}>
                  <motion.span
                    variants={{
                      below: { y: "108%" },
                      shown: {
                        y: "0%",
                        transition: { duration: rolled ? 0.85 : 1.25, delay: (rolled ? 0.1 : 0.18) + i * 0.036, ease: ROLL },
                      },
                      above: { y: "-108%", transition: { duration: 0.6, delay: (all.length - 1 - i) * 0.022, ease: ROLL } },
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

        <div className="er-stage" aria-hidden>
          <ClayRobot
            clear
            neutral
            background={{ top: "#E9E8E4", bottom: "#DCDAD5", shadow: "#56524B", shadowDepth: 55 }}
            colors={{ clay: "#F4F2EE", visor: "#18324D", eyes: "#42C4B2" }}
            scale={narrow ? 148 : 92}
            placement={narrow ? { x: 0, y: 6, angle: 0, tilt: 0 } : { x: 0, y: -5, angle: 0, tilt: 0 }}
            animate
            delay={0.8}
            response={{ hop: 6, track: "page", headTurn: 7, eyeTravel: 7, followSpeed: 6 }}
            walkSpeed={6}
            glance={6}
            advanced={{ eyeGlow: 0.6, sunAngle: 105, occlusion: 1, skyStrength: 0.95, sunStrength: 1.3, sunElevation: 28, gradientCurve: 1.3, cameraDistance: 30, shadowSoftness: 8 }}
            hopKey={hopKey}
            waveKey={waveKey}
            standAt={isActive && !narrow ? 0.44 : null}
            lookAt={
              isActive && phase !== "done" && !narrow ? { u: 0.15, v: 0.82 } : typing ? { u: 0.5, v: 0.95 } : null
            }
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
            <Link to="/products">Products</Link>
            <Link to="/solutions">Solutions</Link>
            <Link to="/about">About</Link>
          </nav>
          <Link
            to="/"
            aria-label={`${SITE_CONFIG.name} home`}
            style={{ display: "inline-flex", alignItems: "center" }}
          >
            <img
              src={SITE_CONFIG.logoPath}
              alt={SITE_CONFIG.name}
              width="128"
              height="32"
              style={{ height: "30px", width: "auto", aspectRatio: "4 / 1" }}
            />
          </Link>
          <nav className="er-nav-end" aria-label="Hero contact links">
            <a href="tel:9715915555">9715915555</a>
            <Link to="/contact">Contact</Link>
          </nav>
        </motion.header>

        <AnimatePresence mode="wait" initial={false}>
          {!isActive ? (
            <motion.p
              key="label"
              className="er-label"
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)", transition: { ...SOFT, delay: 1.35 } }}
              exit={{ opacity: 0, y: -10, filter: "blur(6px)", transition: FLUID }}
            >
              ZenithWay Solutions
              <br />
              Formerly SignBridge
              <br />
              {SITE_CONFIG.domain}
              <br />
              Erode
            </motion.p>
          ) : (
            flow && (
              <motion.aside
                key="panel"
                className="er-call"
                data-phase={phase}
                initial={{ opacity: 0, y: 28, scale: 0.96, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: 18, scale: 0.97, filter: "blur(10px)" }}
                transition={SOFT}
                aria-live="polite"
              >
                <header className="er-ch">
                  <div className="er-status">
                    <span className="er-pulse" style={{ color: tone === "#18324D" ? "#4F91F7" : tone }}>
                      <motion.i
                        animate={phase === "done" ? { scale: 1, opacity: 0 } : { scale: [1, 2.6], opacity: [0.55, 0] }}
                        transition={phase === "done" ? FLUID : { duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                      />
                      <motion.b animate={{ backgroundColor: tone === "#18324D" ? "#4F91F7" : tone }} />
                    </span>
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={phase}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)", color: tone === "#18324D" ? "#4F91F7" : "#42C4B2" }}
                        initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                        exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                      >
                        {WORDS[phase].label}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <b className="er-timer">{clock(elapsed)}</b>
                </header>

                <div className="er-who">
                  <p>{flow.subject}</p>
                  <span>{flow.ask}</span>
                </div>

                <div className="er-track" aria-hidden>
                  <motion.i
                    initial={{ scaleX: 0 }}
                    animate={{
                      scaleX: (step + 1) / STEPS.length,
                      backgroundColor: phase === "done" ? "#F0B84B" : "#42C4B2",
                    }}
                    transition={SOFT}
                  />
                </div>

                <motion.div
                  className="er-wave"
                  aria-hidden
                  initial={false}
                  animate={phase === "done" ? { height: 0, opacity: 0, marginTop: 0 } : { height: 26, opacity: 1, marginTop: 18 }}
                  transition={SOFT}
                >
                  {Array.from({ length: 52 }, (_, i) => (
                    <motion.i
                      key={i}
                      initial={{ scaleY: 0.12 }}
                      animate={
                        phase === "reviewing" || phase === "responding"
                          ? { scaleY: [0.12, 0.3 + ((i * 37) % 70) / 100, 0.18, 0.25 + ((i * 53) % 75) / 100, 0.12], backgroundColor: "#42C4B2" }
                          : { scaleY: 0.12, backgroundColor: "rgba(255,255,255,0.25)" }
                      }
                      transition={
                        phase === "reviewing" || phase === "responding"
                          ? {
                              scaleY: { duration: phase === "responding" ? 0.85 : 1.8, repeat: Infinity, repeatType: "mirror", delay: (i % 11) * 0.06, ease: "easeInOut" },
                              backgroundColor: FLUID,
                            }
                          : FLUID
                      }
                    />
                  ))}
                </motion.div>

                <ol className="er-cap">
                  {(() => {
                    const all = [
                      { key: "init", who: "note", text: `ZenithWay Solutions · ${SITE_CONFIG.domain}` },
                      ...flow.lines.slice(0, shown).map((l, i) => ({ key: `l${i}`, who: l.who as string, text: l.text })),
                    ];
                    const recent = all.slice(-3);
                    return recent.map((l, i) => {
                      const age = recent.length - 1 - i + (writing >= 0 ? 1 : 0);
                      return (
                        <motion.li
                          key={l.key}
                          layout="position"
                          data-who={l.who}
                          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                          animate={{ opacity: age === 0 ? 1 : age === 1 ? 0.42 : 0.16, y: 0, scale: age === 0 ? 1 : 0.92, filter: "blur(0px)" }}
                          transition={SOFT}
                        >
                          {l.who !== "note" && (
                            <span style={{ color: l.who === "zenith" ? "#42C4B2" : undefined }}>
                              {l.who === "zenith" ? "ZenithWay Solutions" : "You"}
                            </span>
                          )}
                          {l.text}
                        </motion.li>
                      );
                    });
                  })()}
                  <AnimatePresence>
                    {writing >= 0 && (
                      <motion.li
                        key={`w${writing}`}
                        layout="position"
                        className="er-typing"
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, transition: { duration: 0.1 } }}
                        aria-hidden
                      >
                        <span style={{ color: flow.lines[writing].who === "zenith" ? "#42C4B2" : undefined }}>
                          {flow.lines[writing].who === "zenith" ? "ZenithWay Solutions" : "You"}
                          <em>
                            {[0, 1, 2].map((d) => (
                              <motion.i
                                key={d}
                                animate={{ opacity: [0.2, 1, 0.2], y: [0, -2, 0] }}
                                transition={{ duration: 0.8, repeat: Infinity, delay: d * 0.14, ease: "easeInOut" }}
                              />
                            ))}
                          </em>
                        </span>
                      </motion.li>
                    )}
                  </AnimatePresence>
                </ol>

                <AnimatePresence>
                  {phase === "done" && (
                    <motion.div
                      className="er-result"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ ...SOFT, delay: 0.1 }}
                    >
                      <div className="er-result-in">
                        <motion.span
                          className="er-check"
                          style={{ color: "#F0B84B" }}
                          initial={{ scale: 0.4, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: "spring", bounce: 0.4, duration: 0.7, delay: 0.25 }}
                        >
                          <svg viewBox="0 0 24 24" aria-hidden>
                            <motion.circle cx="12" cy="12" r="10.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }} />
                            <motion.path d="M7.5 12.4l3 3 6-6.4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.75, ease: "easeOut" }} />
                          </svg>
                        </motion.span>
                        <div>
                          <strong>{flow.result}</strong>
                          <span>{flow.resultSub}</span>
                        </div>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "14px" }}>
                        <a
                          href={mailtoHref}
                          className="er-new"
                          style={{ marginTop: 0, display: "inline-flex", alignItems: "center", justifyContent: "center", background: "#F0B84B", color: "#0B0B0D", borderColor: "#F0B84B", textDecoration: "none" }}
                        >
                          Email Us
                        </a>
                        <motion.button className="er-new" style={{ marginTop: 0 }} onClick={reset} whileTap={{ scale: 0.96 }} transition={SOFT}>
                          Ask again
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.aside>
            )
          )}
        </AnimatePresence>

        <motion.div
          className="er-pitch"
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ ...SOFT, delay: 1.15 }}
        >
          <h2>
            Your path to
            <br />
            what’s next.
          </h2>
          <form className="er-bar" onSubmit={submit}>
            <label>
              <span className="er-sr">Ask ZenithWay Solutions a question</span>
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onFocus={() => setTyping(true)}
                onBlur={() => setTyping(false)}
                placeholder="Ask ZenithWay Solutions..."
                disabled={busy}
              />
            </label>
            <motion.button type="submit" disabled={busy || !text.trim()} whileTap={{ scale: 0.95 }} transition={SOFT}>
              {busy ? "Wait" : "Send"}
            </motion.button>
          </form>
          <div className="er-chips">
            {FLOWS.map((f) => (
              <button key={f.ask} type="button" disabled={busy} onClick={() => run(f)}>
                {f.ask}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
