import { useLayoutEffect, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { skills } from "../../data/portfolio";
import { ChapterHead } from "./Origin";
import { EASE_OUT } from "./utils";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const MARQUEE = [
  "Solidity", "Rust", "Next.js", "TypeScript", "React", "Node.js", "Prisma", "AWS",
  "Solana", "Substrate", "Tailwind", "MongoDB", "Vue", "Nuxt", "Firebase", "CI/CD",
];

// Clip-path tabs: a duplicated "active" layer is clipped to the selected tab,
// so the colour change travels as one shape instead of two crossfading labels.
function Tabs({ active, onChange }) {
  const listRef = useRef(null);
  const [clip, setClip] = useState("inset(0 100% 0 0 round 999px)");

  useIsoLayoutEffect(() => {
    const update = () => {
      const list = listRef.current;
      const btn = list?.querySelectorAll("button")[active];
      if (!btn) return;
      const left = btn.offsetLeft;
      const top = btn.offsetTop;
      const right = list.offsetWidth - (left + btn.offsetWidth);
      const bottom = list.offsetHeight - (top + btn.offsetHeight);
      setClip(`inset(${top}px ${right}px ${bottom}px ${left}px round 999px)`);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [active]);

  return (
    <div className="tabs" style={{ position: "relative" }}>
      <div className="tabs__list" ref={listRef} role="tablist">
        {skills.map((s, i) => (
          <button
            key={s.category}
            role="tab"
            aria-selected={i === active}
            className="tabs__btn"
            onClick={() => onChange(i)}
          >
            {s.category}
          </button>
        ))}
      </div>
      <div className="tabs__list tabs__list--active" aria-hidden="true" style={{ clipPath: clip }}>
        {skills.map((s) => (
          <span key={s.category} className="tabs__btn">
            {s.category}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Toolkit() {
  const [active, setActive] = useState(0);
  const current = skills[active];

  return (
    <section id="toolkit" className="section">
      <ChapterHead num="04" title="Toolkit" kicker="What I reach for" />
      <h2 className="display">
        Tools change. <span className="serif em">Judgement</span> compounds.
      </h2>

      <Tabs active={active} onChange={setActive} />

      <div className="kit">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.category}
            className="kit__panel"
            initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -6, filter: "blur(4px)", transition: { duration: 0.14 } }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
          >
            <ul className="kit__items">
              {current.items.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, ease: EASE_OUT, delay: i * 0.035 }}
                >
                  <span className="mono kit__idx">{String(i + 1).padStart(2, "0")}</span>
                  <span className="kit__name">{item}</span>
                </motion.li>
              ))}
            </ul>
            <aside className="kit__proof">
              <span className="mono">Proof of work</span>
              {current.projects.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </aside>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="marquee" aria-hidden="true">
        {[0, 1].map((row) => (
          <div className={`marquee__row ${row ? "marquee__row--rev" : ""}`} key={row}>
            {[...MARQUEE, ...MARQUEE].map((m, i) => (
              <span key={i} className={i % 3 === 1 ? "serif em" : ""}>
                {m}
                <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
