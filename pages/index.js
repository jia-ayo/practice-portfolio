import { useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight, FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { FloatingAnimation } from "../components/animations";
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
    { icon: FaLinkedin, href: personalInfo.linkedin, label: "LinkedIn" },
    { icon: FaGithub, href: "https://github.com", label: "GitHub" },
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

      <Navigation />

      <main className="relative z-10 bg-gradient-to-b from-slate-900 via-dark-bg to-dark-bg">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-4 pt-20 pb-10">
          <div className="max-w-5xl w-full">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              {/* Avatar */}
              <FloatingAnimation className="mb-8">
                <motion.div
                  whileHover={{ scale: 1.08 }}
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

              {/* Main Title */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
              >
                <span className="block mb-4">Joshua Ilori</span>
                <span className="text-gradient">
                  Software Engineer & Team Lead
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
              >
                Building futuristic solutions with Next.js, blockchain
                technology, and cloud infrastructure. Passionate about leading
                high-performing teams and creating jaw-dropping user
                experiences.
              </motion.p>

              {/* CTA Buttons */}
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
                      boxShadow: "0 0 20px rgba(6, 182, 212, 0.5)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-lg flex items-center justify-center gap-2 hover:shadow-lg transition-all cursor-pointer"
                  >
                    Explore My Work <FaArrowRight />
                  </motion.a>
                </Link>
                <a href={`mailto:${personalInfo.email}`}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 border-2 border-cyan-500 text-cyan-400 font-bold rounded-lg hover:bg-cyan-500/10 transition-all"
                  >
                    Get In Touch
                  </motion.button>
                </a>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="flex justify-center gap-6"
              >
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, color: "#06b6d4" }}
                      className="text-gray-400 hover:text-cyan-400 transition-colors"
                    >
                      <Icon size={24} />
                    </motion.a>
                  );
                })}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="fixed bottom-10 left-1/2 transform -translate-x-1/2 z-10"
        >
          <div className="text-cyan-400 text-sm mb-2">Scroll to explore</div>
          <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-cyan-400 rounded-full mt-2"
            />
          </div>
        </motion.div>

        {/* Quick Stats Section */}
        <section className="py-16 px-4">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: "5+", label: "Experience", icon: "🚀" },
              { number: "15+", label: "Projects", icon: "⚡" },
              { number: "5+", label: "Teams Led", icon: "👥" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="glass rounded-lg p-6 text-center hover:scale-105 transition-transform"
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-cyan-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
