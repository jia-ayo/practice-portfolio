import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform, animate } from "framer-motion";
import { EASE_OUT } from "./utils";

export function ChapterHead({ num, title, kicker }) {
  return (
    <motion.div
      className="chapter"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: EASE_OUT }}
    >
      <span className="mono chapter__num">Chapter {num}</span>
      <span className="chapter__rule" />
      <span className="mono chapter__title">{title}</span>
      {kicker && <span className="mono chapter__kicker">{kicker}</span>}
    </motion.div>
  );
}

const STORY =
  "It started with machines. A mechatronics student wiring motors and writing C++ for things that move. Then I found code that moves value — contracts that can't lie, ledgers anyone can verify — and I never looked back. Four years, eleven products and four chains later, I still build the same way: make the complex feel obvious, and make it hold.";

const HIGHLIGHT = new Set(["machines.", "value", "never", "obvious,", "hold."]);

function Word({ children, progress, range, hot }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span className={`reveal__word ${hot ? "reveal__word--hot serif" : ""}`} style={{ opacity }}>
      {children}
    </motion.span>
  );
}

function ScrollText() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = STORY.split(" ");
  return (
    <p ref={ref} className="reveal" aria-label={STORY}>
      {words.map((w, i) => (
        <Word
          key={i}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          hot={HIGHLIGHT.has(w)}
        >
          {w}
        </Word>
      ))}
    </p>
  );
}

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: EASE_OUT,
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className="stat__num serif">
      {String(val).padStart(2, "0")}
      <span className="stat__suffix">{suffix}</span>
    </span>
  );
}

const STATS = [
  { to: 11, suffix: "", label: "Products shipped, from cloud infrastructure and AI environments to payment rails and NFT drops" },
  { to: 4, suffix: "", label: "Chains: Ethereum, Solana, Polkadot, Toronet" },
  { to: 5, suffix: "", label: "Engineering teams led" },
  { to: 5, suffix: "+", label: "Years writing production code" },
];

export default function Origin() {
  return (
    <section id="origin" className="section">
      <ChapterHead num="01" title="Origin" kicker="2021 → now" />
      <ScrollText />

      <div className="stats">
        {STATS.map((s, i) => (
          <motion.div
            className="stat"
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: i * 0.06 }}
          >
            <Counter to={s.to} suffix={s.suffix} />
            <span className="stat__label">{s.label}</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="edu"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: EASE_OUT }}
      >
        <span className="mono edu__tag">Where it began</span>
        <div className="edu__body">
          <h3 className="serif">B.Eng. Mechatronics Engineering</h3>
          <p>Bells University of Technology, Ota · 2021 – 2025</p>
        </div>
        <div className="edu__chips">
          {["C++", "Python", "Deep Learning", "CAD", "AI & ML", "Problem-solving"].map((c) => (
            <span className="chip" key={c}>
              {c}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
