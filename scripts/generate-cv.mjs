// Generates a lightweight, text-based CV (selectable + ATS-friendly) from data/portfolio.js.
// Run: npm run cv   (also runs automatically before `npm run build`)
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { jsPDF } from "jspdf";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(root, "public", "ilori-joshua-resume.pdf");

// data/portfolio.js uses ESM exports in a CommonJS package, so load it as a data: module.
const src = readFileSync(join(root, "data", "portfolio.js"), "utf8");
const { personalInfo, experience, skills, education } = await import(
  "data:text/javascript;base64," + Buffer.from(src).toString("base64")
);

const MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
const toTime = (part) => {
  if (/present/i.test(part)) return Infinity;
  const [m, y] = part.trim().split(" ");
  return new Date(Number(y), MONTHS[m] ?? 0).getTime();
};
const startOf = (d) => toTime(d.split(" - ")[0]);
const endOf = (d) => toTime(d.split(" - ")[1] ?? d.split(" - ")[0]);

const SUMMARY =
  "Software engineer and team lead with 5+ years building cloud infrastructure, AI environments, smart contracts and full-stack products. " +
  "Currently Systems Architect & Head of Engineering at Pantech Dynamics, working on managed Kubernetes, agentic VMs, object storage and KVM orchestration. " +
  "Has led five engineering teams across cloud, blockchain and commerce products, and shipped on Ethereum, Solana, Polkadot and Toronet.";

const PROJECTS = [
  ["Polkavue", "Prediction marketplace where anyone can create a market. TypeScript, Solidity, AWS Amplify."],
  ["NestJS microservices", "Event-driven microservices over Kafka in Nx and Turborepo monorepos. NestJS, Kafka, Docker."],
  ["Discuss", "Social discussion app (Twitter-style). Next.js, TypeScript."],
  ["Rust blockchain", "Blockchain prototype written from first principles in Rust."],
  ["Neural network matrices", "Neural network maths implemented from scratch in Rust."],
];

// ---------------------------------------------------------------------------
const doc = new jsPDF({ unit: "mm", format: "a4", compress: true });
doc.setProperties({
  title: "Joshua Ilori — CV",
  subject: "Curriculum Vitae",
  author: personalInfo.name,
  keywords: "software engineer, team lead, cloud infrastructure, blockchain, full-stack",
});

const PAGE_W = 210;
const PAGE_H = 297;
const M = 16; // margin
const W = PAGE_W - M * 2;
const INK = [20, 20, 22];
const MUTED = [105, 100, 94];
const ACCENT = [214, 78, 36];
let y = M;

const ensure = (h) => {
  if (y + h > PAGE_H - M) {
    doc.addPage();
    y = M;
  }
};
const font = (style, size, color = INK) => {
  doc.setFont("helvetica", style);
  doc.setFontSize(size);
  doc.setTextColor(...color);
};
const lh = (size) => size * 0.3528 * 1.3; // pt -> mm with leading

const para = (text, { size = 9.5, style = "normal", color = INK, indent = 0, gap = 0 } = {}) => {
  font(style, size, color);
  const lines = doc.splitTextToSize(text, W - indent);
  lines.forEach((line) => {
    ensure(lh(size));
    doc.text(line, M + indent, y + lh(size) * 0.75);
    y += lh(size);
  });
  y += gap;
};

const section = (title) => {
  ensure(14);
  y += 2.5;
  font("bold", 9, ACCENT);
  doc.setCharSpace(0.6);
  doc.text(title.toUpperCase(), M, y + 3);
  doc.setCharSpace(0);
  doc.setDrawColor(...ACCENT);
  doc.setLineWidth(0.3);
  doc.line(M, y + 5, M + W, y + 5);
  y += 8;
};

// Header ---------------------------------------------------------------------
font("bold", 24);
doc.text(personalInfo.name, M, y + 8);
y += 12;
font("normal", 11.5, MUTED);
doc.text("Systems Architect · Software Engineer · Team Lead", M, y + 4);
y += 8;

const contacts = [
  [personalInfo.email, `mailto:${personalInfo.email}`],
  [personalInfo.phone, `tel:${personalInfo.phone}`],
  [personalInfo.location, null],
  ["jia-ayo.vercel.app", "https://jia-ayo.vercel.app/"],
  ["linkedin.com/in/jia-ayo", personalInfo.social.linkedin],
  ["github.com/jia-ayo", personalInfo.social.github],
  ["x.com/jia_ayo", personalInfo.social.x],
];
font("normal", 8.4, INK);
let x = M;
contacts.forEach(([label, url], i) => {
  const sep = "  |  ";
  const w = doc.getTextWidth(label);
  const sw = i > 0 ? doc.getTextWidth(sep) : 0;
  if (x + sw + w > M + W) {
    x = M;
    y += 4.6;
  } else if (i > 0) {
    font("normal", 8.4, MUTED);
    doc.text(sep, x, y + 3);
    font("normal", 8.4, INK);
    x += sw;
  }
  if (url) doc.textWithLink(label, x, y + 3, { url });
  else doc.text(label, x, y + 3);
  x += w;
});
y += 6;

// Summary --------------------------------------------------------------------
section("Profile");
para(SUMMARY, { size: 9.5 });

// Experience -----------------------------------------------------------------
section("Experience");
[...experience]
  .sort((a, b) => endOf(b.date) - endOf(a.date) || startOf(b.date) - startOf(a.date))
  .forEach((job) => {
    ensure(16);
    font("bold", 10.5);
    doc.text(job.company, M, y + 3.6);
    const cw = doc.getTextWidth(job.company);
    font("normal", 8.5, MUTED);
    doc.text(`  ·  ${job.type}`, M + cw, y + 3.6);
    font("normal", 8.8, MUTED);
    doc.text(job.date.replace(" - ", " – "), M + W, y + 3.6, { align: "right" });
    y += 5;
    para(job.position, { size: 9.3, style: "italic", color: INK });
    y += 0.8;
    job.highlights.forEach((h) => {
      font("normal", 9.2);
      const lines = doc.splitTextToSize(h, W - 5);
      ensure(lh(9.2) * lines.length);
      doc.setTextColor(...ACCENT);
      doc.text("•", M + 1, y + lh(9.2) * 0.75);
      doc.setTextColor(...INK);
      lines.forEach((line) => {
        doc.text(line, M + 5, y + lh(9.2) * 0.75);
        y += lh(9.2);
      });
    });
    font("normal", 8.2, MUTED);
    ensure(lh(8.2));
    const stack = `Stack: ${job.skills.join(", ")}`;
    doc.text(stack, M + 5, y + lh(8.2) * 0.75);
    if (job.link) {
      const label = job.link.replace(/^https?:\/\//, "").replace(/\/$/, "");
      const sx = M + 5 + doc.getTextWidth(stack + "   ·   ");
      doc.text("·", M + 5 + doc.getTextWidth(stack + "   "), y + lh(8.2) * 0.75);
      doc.setTextColor(...ACCENT);
      doc.textWithLink(label, sx, y + lh(8.2) * 0.75, { url: job.link });
    }
    y += lh(8.2);
    y += 2.4;
  });

// Skills ---------------------------------------------------------------------
section("Skills");
[
  { category: "Infrastructure", items: ["Kubernetes", "KVM", "Terraform", "Docker", "Kafka", "RabbitMQ"] },
  ...skills,
  { category: "Languages", items: ["TypeScript", "JavaScript", "Go", "Rust", "Solidity", "Python"] },
].forEach((s) => {
  font("bold", 9.2);
  const label = `${s.category}: `;
  const lw = doc.getTextWidth(label);
  ensure(lh(9.2));
  doc.text(label, M, y + lh(9.2) * 0.75);
  font("normal", 9.2);
  const lines = doc.splitTextToSize(s.items.join(", "), W - lw);
  lines.forEach((line, i) => {
    ensure(lh(9.2));
    doc.text(line, M + lw, y + lh(9.2) * 0.75);
    y += lh(9.2);
  });
  y += 0.8;
});


// Projects -------------------------------------------------------------------
section("Selected projects");
PROJECTS.forEach(([name, desc]) => {
  font("bold", 9.2);
  const label = `${name} — `;
  const lw = doc.getTextWidth(label);
  ensure(lh(9.2));
  doc.text(label, M, y + lh(9.2) * 0.75);
  font("normal", 9.2);
  doc.splitTextToSize(desc, W - lw).forEach((line) => {
    ensure(lh(9.2));
    doc.text(line, M + lw, y + lh(9.2) * 0.75);
    y += lh(9.2);
  });
  y += 0.8;
});

// Education ------------------------------------------------------------------
section("Education");
education.forEach((e) => {
  ensure(14);
  font("bold", 10.5);
  doc.text(`B.Eng. ${e.field}`, M, y + 3.6);
  font("normal", 8.8, MUTED);
  doc.text(e.year.replace(" - ", " – "), M + W, y + 3.6, { align: "right" });
  y += 5;
  para(e.school, { size: 9.3, style: "italic" });
  para(`Focus: ${e.skills.join(", ")}`, { size: 8.4, color: MUTED });
});

// Footer on every page ---------------------------------------------------------
const pages = doc.getNumberOfPages();
for (let p = 1; p <= pages; p++) {
  doc.setPage(p);
  font("normal", 7.5, MUTED);
  doc.text(`${personalInfo.name} · ${personalInfo.email}`, M, PAGE_H - 8);
  doc.text(`${p} / ${pages}`, M + W, PAGE_H - 8, { align: "right" });
}

writeFileSync(OUT, Buffer.from(doc.output("arraybuffer")));
console.log(`CV written to public/ilori-joshua-resume.pdf (${pages} pages)`);
