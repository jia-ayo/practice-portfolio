import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { CV_URL, EASE_OUT } from "./utils";

const LINKS = [
  { id: "origin", label: "Origin" },
  { id: "chain", label: "The Chain" },
  { id: "craft", label: "Craft" },
  { id: "toolkit", label: "Toolkit" },
];

export default function Nav({ ready }) {
  const [active, setActive] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["hero", ...LINKS.map((l) => l.id), "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <motion.header
        className={`nav ${scrolled ? "nav--scrolled" : ""}`}
        initial={{ opacity: 0, y: -12 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.5 }}
      >
        <a href="#hero" className="nav__logo" aria-label="Back to top">
          <span className="serif">J</span>
          <span className="nav__logo-dot" />
          <span className="serif">I</span>
        </a>
        <nav className="nav__links" aria-label="Chapters">
          {LINKS.map((l, i) => (
            <a key={l.id} href={`#${l.id}`} className={`nav__link ${active === l.id ? "is-active" : ""}`}>
              <span className="mono nav__num">0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav__actions">
          <a href={CV_URL} download="Joshua-Ilori-CV.pdf" className="btn btn--small btn--ghost">
            CV <span aria-hidden="true">↓</span>
          </a>
          <a href="#contact" className="btn btn--small">
            Let&apos;s talk
          </a>
        </div>
      </motion.header>
    </>
  );
}
