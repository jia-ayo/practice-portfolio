import { useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaBrain,
  FaRocket,
  FaUsers,
} from "react-icons/fa";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { FloatingAnimation } from "../components/animations";
import { TextGenerateEffect } from "../components/TextGenerateEffect";
import { MovingBorder } from "../components/MovingBorder";
import { AuroraBackground } from "../components/AuroraBackground";
import { HeroHighlight, BentoCard } from "../components/AdvancedUI";
import { CVDownload } from "../components/CVDownload";
import {
  ParticleBackground,
  OrbitingElements,
  FluidCursor,
} from "../components/CursorEffects";
import { personalInfo } from "../data/portfolio";
import Image from "next/image";

export default function Home() {
  useEffect(() => {
    const canvas = document.getElementById("canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const particles = [];

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.fillStyle = `rgba(6, 182, 212, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < 50; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const socialLinks = [
    { icon: FaLinkedin, href: personalInfo.social.linkedin, label: "LinkedIn" },
    { icon: FaGithub, href: personalInfo.social.github, label: "GitHub" },
    { icon: FaEnvelope, href: `mailto:${personalInfo.email}`, label: "Email" },
  ];

  return (
    <>
      <Head>
        <title>Joshua Ilori - Software Engineer & Team Lead</title>
        <meta
          name="description"
          content="Futuristic portfolio showcasing blockchain development, full-stack engineering, and team leadership"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <canvas
        id="canvas"
        className="fixed top-0 left-0 w-full h-full pointer-events-none"
      />
      <ParticleBackground />
      <FluidCursor />

      <Navigation />

      <main className="relative z-10 bg-gradient-to-b from-slate-900 via-dark-bg to-dark-bg">
        {/* Hero Section with Advanced Effects */}
        <section className="min-h-screen flex items-center justify-center px-4 pt-20 pb-10 relative overflow-hidden">
          {/* Background glow effects */}
          <motion.div
            className="absolute top-40 left-1/2 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl -translate-x-1/2"
            animate={{
              y: [0, 50, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-40 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
            animate={{
              y: [0, -50, 0],
              scale: [1.1, 1, 1.1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />

          <div className="max-w-5xl w-full relative z-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              {/* Avatar with glow */}
              <FloatingAnimation className="my-8">
                <motion.div
                  whileHover={{
                    scale: 1.08,
                    boxShadow: "0 0 40px rgba(6, 182, 212, 0.8)",
                  }}
                  className="w-40 h-40 md:w-48 md:h-48 mx-auto mb-8 rounded-full overflow-hidden border-4 border-cyan-400 shadow-2xl shadow-cyan-500/50"
                >
                  <Image
                    src="/jiaImg.png"
                    alt="Joshua Ilori"
                    width={192}
                    height={192}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </FloatingAnimation>

              {/* Main Title with Highlight */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                <div className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                  <div className="block mb-4">Joshua Ilori</div>
                  <div className="block tracking-tight bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 text-transparent font-semibold p-2 lg:h-24">
                    Software Engineer & Team Lead
                  </div>
                </div>
              </motion.div>

              {/* Animated subtitle */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="mb-8"
              >
                <p className="text-lg md:text-xl text-gray-300 mb-4 max-w-2xl mx-auto leading-relaxed">
                  Full-stack engineer specializing in{" "}
                  <span className="text-cyan-400 font-semibold">frontend</span>,{" "}
                  <span className="text-cyan-400 font-semibold">backend</span>,
                  and{" "}
                  <span className="text-cyan-400 font-semibold">
                    blockchain
                  </span>{" "}
                  development with expertise across{" "}
                  <span className="text-blue-400 font-semibold">
                    cloud infrastructure
                  </span>
                  , and{" "}
                  <span className="text-blue-400 font-semibold">
                    smart contracts
                  </span>
                </p>
                <p className="text-gray-400 max-w-2xl mx-auto">
                  Leading high-performing teams | Building scalable solutions |
                  Creating exceptional experiences
                </p>
              </motion.div>

              {/* CTA Buttons with Moving Border */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
              >
                <Link href="/experience">
                  <motion.a
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 0 30px rgba(6, 182, 212, 0.6)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 text-white font-bold rounded-lg flex items-center justify-center gap-2 hover:shadow-lg transition-all cursor-pointer group"
                  >
                    <span>Explore My Work</span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <FaArrowRight />
                    </motion.span>
                  </motion.a>
                </Link>
                <MovingBorder duration={4} className="w-full sm:w-auto">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="px-8 py-4 text-cyan-400 font-bold rounded-lg flex items-center justify-center gap-2 hover:text-cyan-300 transition-all h-full"
                  >
                    Get In Touch
                  </a>
                </MovingBorder>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="flex justify-center gap-6"
              >
                {[
                  {
                    icon: FaLinkedin,
                    href: personalInfo.social.linkedin,
                    label: "LinkedIn",
                  },
                  {
                    icon: FaGithub,
                    href: personalInfo.social.github,
                    label: "GitHub",
                  },
                  {
                    icon: FaEnvelope,
                    href: `mailto:${personalInfo.email}`,
                    label: "Email",
                  },
                ].map((link) => {
                  const Icon = link.icon;
                  return (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.3, rotate: 10 }}
                      className="p-4 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:text-white hover:bg-cyan-500/20 transition-all"
                    >
                      <Icon size={24} />
                    </motion.a>
                  );
                })}
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="fixed bottom-10 left-1/2 transform -translate-x-1/2 z-50"
          >
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-cyan-400 text-sm mb-2 text-center"
            >
              Scroll to explore
            </motion.div>
            <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 h-2 bg-cyan-400 rounded-full mt-2"
              />
            </div>
          </motion.div>
        </section>

        {/* Stats Section with Bento Cards */}
        <section className="py-24 px-4 relative">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-gradient">Track Record</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Delivering excellence across multiple domains
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <BentoCard
                icon={FaRocket}
                title="5+ Years"
                description="Building cutting-edge solutions with modern technologies"
                delay={0}
              />
              <BentoCard
                icon={FaBrain}
                title="15+ Projects"
                description="Diverse portfolio spanning blockchain, web, and cloud"
                delay={0.2}
              />
              <BentoCard
                icon={FaUsers}
                title="5+ Teams Led"
                description="Mentoring developers and driving technical excellence"
                delay={0.4}
              />
            </div>
          </div>
        </section>

        {/* Featured Section */}
        <section className="py-24 px-4 relative overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent pointer-events-none" />

          <div className="max-w-6xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-gradient">Areas of Expertise</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Blockchain Development",
                  skills: ["Solidity", "Rust", "Web3.js", "Smart Contracts"],
                  projects: "Toronet, Polkavue, Radius Bet",
                  accent: "from-cyan-500",
                },
                {
                  title: "Full-Stack Engineering",
                  skills: ["Next.js", "React", "Node.js", "Prisma"],
                  projects: "BreezyMotion, Zendmart",
                  accent: "from-blue-500",
                },
                {
                  title: "Cloud & DevOps",
                  skills: ["AWS", "CI/CD", "Docker", "Kubernetes"],
                  projects: "Ballotchain Infrastructure",
                  accent: "from-purple-500",
                },
                {
                  title: "Team Leadership",
                  skills: ["Agile", "Mentoring", "Architecture", "Strategy"],
                  projects: "Multiple cross-functional teams",
                  accent: "from-pink-500",
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -10 }}
                  className={`group relative bg-gradient-to-br ${item.accent} to-transparent opacity-5 hover:opacity-10 rounded-2xl p-8 border border-gray-700/50 hover:border-gray-600 transition-all overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900" />
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-4 text-white">
                      {item.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <p className="text-gray-400 text-sm">
                      <span className="text-cyan-400 font-semibold">
                        Featured:
                      </span>{" "}
                      {item.projects}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <CVDownload />
      <Footer />
    </>
  );
}
