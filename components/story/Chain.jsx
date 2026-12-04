import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { experience } from "../../data/portfolio";
import { ChapterHead } from "./Origin";
import { EASE_OUT, startOf, useMediaQuery } from "./utils";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

// Career as a blockchain: oldest role is the genesis block.
const BLOCKS = [...experience]
  .sort((a, b) => startOf(a.date) - startOf(b.date))
  .map((job, i) => ({
    ...job,
    height: i,
  }));

function Block({ block, active }) {
  return (
    <article className={`block ${active ? "is-active" : ""}`}>
      <header className="block__head mono">
        <span>Block #{String(block.height).padStart(4, "0")}</span>
        <span className="block__type">{block.type}</span>
      </header>
      <h3 className="block__company serif">{block.company}</h3>
      <p className="block__role">{block.position}</p>
      <p className="block__date mono">{block.date}</p>
      <ul className="block__list">
        {block.highlights.slice(0, 3).map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <footer className="block__foot">
        <div className="block__chips">
          {block.skills.slice(0, 4).map((s) => (
            <span className="chip chip--sm" key={s}>
              {s}
            </span>
          ))}
        </div>
        {block.link && (
          <a className="block__link" href={block.link} target="_blank" rel="noreferrer" aria-label={`Visit ${block.company}`}>
            ↗
          </a>
        )}
      </footer>
    </article>
  );
}

function Link() {
  return (
    <div className="link" aria-hidden="true">
      <span className="link__line" />
      <span className="link__node" />
    </div>
  );
}

function HorizontalChain() {
  const section = useRef(null);
  const track = useRef(null);
  const distance = useRef(0);
  const [height, setHeight] = useState("400vh");
  const [active, setActive] = useState(0);

  useIsoLayoutEffect(() => {
    const measure = () => {
      const d = track.current.scrollWidth - window.innerWidth;
      distance.current = Math.max(0, d);
      setHeight(`${distance.current + window.innerHeight}px`);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 32, restDelta: 0.0005 });
  const x = useTransform(smooth, (v) => -v * distance.current);
  const fill = useTransform(smooth, [0.04, 0.92], [0, 1]);

  const cells = useRef([]);
  // Highlight whichever block sits closest to the reading line (40% across the viewport).
  useMotionValueEvent(x, "change", () => {
    const focus = window.innerWidth * 0.4;
    let best = 0;
    let bestDist = Infinity;
    cells.current.forEach((el, i) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - focus);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setActive((prev) => (prev === best ? prev : best));
  });

  return (
    <section ref={section} className="hchain" style={{ height }}>
      <div className="hchain__sticky">
        <div className="hchain__hud mono">
          <span>
            Syncing block <b>{String(active + 1).padStart(2, "0")}</b> / {BLOCKS.length}
          </span>
          <span className="hchain__bar">
            <motion.span style={{ scaleX: fill }} />
          </span>
          <span>{BLOCKS[active].date.split(" - ")[0]}</span>
        </div>

        <motion.div ref={track} className="hchain__track" style={{ x }}>
          <div className="hchain__intro">
            <ChapterHead num="02" title="The Chain" kicker="11 blocks" />
            <h2 className="display">
              Every role a block.
              <br />
              <span className="serif em">Each one</span> built on the last.
            </h2>
            <p className="muted">
              From a freelance NFT drop in 2022 to leading teams across four chains — here&apos;s the ledger, genesis first.
              Keep scrolling.
            </p>
          </div>

          {BLOCKS.map((b, i) => (
            <div className="hchain__cell" key={b.id}>
              {i > 0 && <Link />}
              <div ref={(el) => (cells.current[i] = el)}>
                <Block block={b} active={i === active} />
              </div>
            </div>
          ))}

          <div className="hchain__cell">
            <Link />
            <a href="#contact" className="block block--pending">
              <header className="block__head mono">
                <span>Block #{String(BLOCKS.length).padStart(4, "0")}</span>
                <span className="block__type">Pending</span>
              </header>
              <div className="block__mining mono">
                <span className="pulse" /> Awaiting next transaction…
              </div>
              <h3 className="block__company serif">Your project?</h3>
              <p className="block__role">The next block is unwritten. Let&apos;s mine it together.</p>
              <span className="btn">Start a conversation →</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function VerticalChain() {
  return (
    <section className="section vchain">
      <ChapterHead num="02" title="The Chain" kicker="11 blocks" />
      <h2 className="display">
        Every role a block. <span className="serif em">Each one</span> built on the last.
      </h2>
      <div className="vchain__list">
        {BLOCKS.map((b) => (
          <motion.div
            key={b.id}
            className="vchain__item"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
          >
            <Block block={b} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default function Chain() {
  const wide = useMediaQuery("(min-width: 900px)");
  return <div id="chain">{wide ? <HorizontalChain /> : <VerticalChain />}</div>;
}
