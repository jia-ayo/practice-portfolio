import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { personalInfo } from "../../data/portfolio";
import { ChapterHead } from "./Origin";
import { CV_URL, EASE_OUT, useLagosTime } from "./utils";

function Magnetic({ children, className, ...props }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.6 });

  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button ref={ref} className={className} style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={leave} {...props}>
      {children}
    </motion.button>
  );
}

const SOCIALS = [
  { label: "GitHub", href: personalInfo.social.github },
  { label: "LinkedIn", href: personalInfo.social.linkedin },
  { label: "X / Twitter", href: personalInfo.social.x },
];

const NAME = "Joshua Ilori";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  const time = useLagosTime();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="section contact__inner">
        <ChapterHead num="05" title="Epilogue" kicker="The next block" />
        <motion.h2
          className="contact__title"
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: EASE_OUT }}
        >
          Let&apos;s build something
          <br />
          <span className="serif em">worth trusting.</span>
        </motion.h2>

        <div className="contact__actions">
          <Magnetic className="btn btn--big" onClick={copy} aria-live="polite">
            <span className="btn__label">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={copied ? "c" : "e"}
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                  transition={{ duration: 0.22, ease: EASE_OUT }}
                >
                  {copied ? "Copied to clipboard ✓" : personalInfo.email}
                </motion.span>
              </AnimatePresence>
            </span>
          </Magnetic>
          <a className="btn btn--ghost" href={`mailto:${personalInfo.email}`}>
            Open mail app ↗
          </a>
          <a className="btn btn--ghost" href={CV_URL} download="Joshua-Ilori-CV.pdf">
            Download CV ↓ <span className="btn__meta mono">PDF · 13 KB</span>
          </a>
        </div>

        <div className="contact__grid">
          <div>
            <span className="mono muted">Elsewhere</span>
            <ul className="socials">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    <span>{s.label}</span>
                    <span className="socials__arrow">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="mono muted">Local time</span>
            <p className="contact__time serif">{time || "--:--:--"}</p>
            <p className="muted">West Africa Time · Usually replies within a day</p>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="footer__name serif" aria-label={NAME}>
          {NAME.split("").map((ch, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              initial={{ y: "100%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE_OUT, delay: i * 0.035 }}
            >
              {ch === " " ? " " : ch}
            </motion.span>
          ))}
        </div>
        <div className="footer__row mono">
          <span>© {new Date().getFullYear()} Joshua Ilori</span>
          <a href="#hero">Back to genesis ↑</a>
        </div>
      </footer>
    </section>
  );
}
