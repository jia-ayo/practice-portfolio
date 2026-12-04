import { motion } from "framer-motion";
import { ChapterHead } from "./Origin";
import { EASE_OUT } from "./utils";

const PRINCIPLES = [
  {
    n: "i.",
    title: "Clarity over cleverness",
    body: "At Toronet I built a deployer and an interface that let non-technical people work with smart contracts directly. If a tool needs a manual, it isn't finished yet.",
    tag: "Toronet · Deployer UI",
  },
  {
    n: "ii.",
    title: "Small, confident steps",
    body: "CI/CD on AWS EC2 for Ballotchain, payment and shipping automation for Intercomswitch Investment Limited. Small releases that land safely beat big ones that might not.",
    tag: "Ballotchain · Intercomswitch",
  },
  {
    n: "iii.",
    title: "The team is the product",
    body: "I've led designers, frontend and mobile engineers across five teams. My job is to remove friction so good people can do their best work.",
    tag: "Pantech · Toronet · 5 teams",
  },
];

function onSpot(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export default function Craft() {
  return (
    <section id="craft" className="section">
      <ChapterHead num="03" title="Craft" kicker="How I lead" />
      <motion.blockquote
        className="quote"
        initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: EASE_OUT }}
      >
        &ldquo;The best thing I&apos;ve shipped wasn&apos;t code. It was a team that{" "}
        <span className="serif em">kept shipping</span> without me in the room.&rdquo;
      </motion.blockquote>

      <div className="principles">
        {PRINCIPLES.map((p, i) => (
          <motion.article
            key={p.title}
            className="principle"
            onPointerMove={onSpot}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: i * 0.08 }}
          >
            <span className="principle__n serif">{p.n}</span>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
            <span className="mono principle__tag">{p.tag}</span>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
