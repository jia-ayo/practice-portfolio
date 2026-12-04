import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import ChainCanvas from "./ChainCanvas";
import { EASE_OUT, useLagosTime } from "./utils";

const LINES = [
  [{ t: "I" }, { t: "build" }, { t: "systems" }],
  [{ t: "people" }, { t: "can" }, { t: "trust.", em: true }],
];

export default function Hero({ ready }) {
  const ref = useRef(null);
  const time = useLagosTime();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  let wordIndex = 0;
  const show = ready ? "show" : "hide";

  return (
    <section id="hero" ref={ref} className="hero">
      <ChainCanvas />
      <div className="hero__glow" aria-hidden="true" />

      <motion.div className="hero__inner" style={{ y, opacity: fade, scale }}>
        <h1 className="hero__title" aria-label="I build systems people can trust.">
          {LINES.map((line, li) => (
            <span className="hero__line" key={li} aria-hidden="true">
              {line.map((w) => {
                const i = wordIndex++;
                return (
                  <span className="hero__mask" key={w.t}>
                    <motion.span
                      className={`hero__word ${w.em ? "serif hero__em" : ""}`}
                      initial="hide"
                      animate={show}
                      variants={{
                        hide: { y: "110%", rotate: 4, filter: "blur(8px)" },
                        show: { y: "0%", rotate: 0, filter: "blur(0px)" },
                      }}
                      transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.15 + i * 0.07 }}
                    >
                      {w.t}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          ))}
        </h1>

        <div className="hero__bottom">
          <motion.p
            className="hero__lede"
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.75 }}
          >
            I&apos;m <strong>Joshua Ilori</strong> — a software engineer and team lead building cloud infrastructure, AI environments, smart contracts,
            full-stack products, and the playbooks that help teams ship them.
          </motion.p>

          <motion.div
            className="hero__portrait"
            initial={{ clipPath: "inset(100% 0% 0% 0% round 999px)", opacity: 0 }}
            animate={ready ? { clipPath: "inset(0% 0% 0% 0% round 999px)", opacity: 1 } : {}}
            transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.55 }}
          >
            <svg className="hero__ring" viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path id="ring" d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0" />
              </defs>
              <text>
                <textPath href="#ring" startOffset="0">
                  SOFTWARE ENGINEER · TEAM LEAD · BLOCKCHAIN · FULL-STACK ·
                </textPath>
              </text>
            </svg>
            <div className="hero__avatar">
              <Image src="/jiaImg.png" alt="Illustrated portrait of Joshua Ilori" width={400} height={400} priority />
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="hero__meta mono"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1.1 }}
      >
        <span>Nigeria · {time ? `${time} WAT` : "--:--:-- WAT"}</span>
        <a href="#origin" className="hero__scroll">
          Scroll to begin the story <span className="hero__scroll-line" />
        </a>
        <span>Est. 2022 · Block 11</span>
      </motion.div>
    </section>
  );
}
