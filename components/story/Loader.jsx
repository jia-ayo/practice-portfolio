import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EASE_IN_OUT } from "./utils";

// A short "genesis" intro. Shown once per session, skipped for reduced motion.
export default function Loader({ onDone }) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || sessionStorage.getItem("ji-intro")) {
      setVisible(false);
      onDone();
      return;
    }
    sessionStorage.setItem("ji-intro", "1");

    const duration = 1300;
    const start = performance.now();
    let raf;
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(step);
      else setTimeout(() => setVisible(false), 220);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          className="loader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE_IN_OUT }}
        >
          <div className="loader__meta mono">
            <span>Syncing chain</span>
            <span>Genesis · 2022</span>
          </div>
          <div className="loader__count">
            {String(count).padStart(3, "0")}
            <span className="loader__pct">%</span>
          </div>
          <div className="loader__bar">
            <span style={{ transform: `scaleX(${count / 100})` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
