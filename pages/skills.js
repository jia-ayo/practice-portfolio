import Head from "next/head";
import { motion } from "framer-motion";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { FadeInUp, ScaleInOnScroll } from "../components/animations";
import { MovingBorder } from "../components/MovingBorder";
import { GlareCard } from "../components/GlareCard";
import { ParticleBackground } from "../components/CursorEffects";
import { skills } from "../data/portfolio";

export default function Skills() {
  return (
    <>
      <Head>
        <title>Skills - Joshua Ilori</title>
        <meta name="description" content="My technical skills and expertise" />
      </Head>

      <Navigation />

      <main className="relative z-10 pt-20">
        <ParticleBackground />

        {/* Header */}
        <section className="min-h-[40vh] flex items-center justify-center px-4 py-20 relative">
          {/* Gradient glow background */}
          <motion.div
            className="absolute top-20 left-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -translate-x-1/2"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />

          <div className="max-w-4xl w-full text-center relative z-10">
            <FadeInUp>
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="text-gradient">Technical Arsenal</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Crafted expertise across blockchain, full-stack development, and
                team leadership
              </p>
            </FadeInUp>
          </div>
        </section>

        {/* Skills Grid */}
        <section className="px-4 py-20 relative">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skills.map((skillCategory, idx) => (
                <GlareCard key={skillCategory.category} className="h-full">
                  <MovingBorder
                    duration={Math.random() * 5 + 3}
                    className="h-full"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1, duration: 0.6 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -5 }}
                      className="glass rounded-lg p-8 hover:shadow-xl hover:shadow-blue-500/30 transition-all h-full relative group"
                    >
                      {/* Corner accent */}
                      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

                      <div className="relative z-10">
                        <motion.h3
                          className="text-2xl font-bold text-gradient mb-6"
                          whileHover={{ scale: 1.05 }}
                        >
                          {skillCategory.category}
                        </motion.h3>

                        <div className="flex flex-wrap gap-3 mb-5">
                          {skillCategory.items.map((item, i) => (
                            <motion.span
                              key={item}
                              initial={{ opacity: 0, scale: 0.8 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              transition={{ delay: i * 0.05 }}
                              viewport={{ once: true }}
                              whileHover={{ scale: 1.15, y: -4 }}
                              className="px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 rounded-full text-sm font-semibold border border-cyan-500/30 hover:border-cyan-400 transition-all cursor-default group-hover:from-cyan-500/30 group-hover:to-blue-500/30"
                            >
                              {item}
                            </motion.span>
                          ))}
                        </div>

                        {skillCategory.projects && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            viewport={{ once: true }}
                            className="border-t border-cyan-500/20 pt-4"
                          >
                            <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-widest">
                              ✨ Featured Projects
                            </p>
                            <div className="space-y-2">
                              {skillCategory.projects.map((project, i) => (
                                <motion.div
                                  key={project}
                                  initial={{ opacity: 0, x: -10 }}
                                  whileInView={{ opacity: 1, x: 0 }}
                                  transition={{ delay: 0.3 + i * 0.1 }}
                                  viewport={{ once: true }}
                                  className="text-sm text-gray-300 flex items-center gap-2 group/project"
                                >
                                  <motion.span
                                    animate={{ x: [0, 4, 0] }}
                                    transition={{
                                      duration: 1.5,
                                      repeat: Infinity,
                                      delay: i * 0.2,
                                    }}
                                    className="text-cyan-400 font-bold"
                                  >
                                    →
                                  </motion.span>
                                  <span className="group-hover/project:text-cyan-300 transition-colors">
                                    {project}
                                  </span>
                                </motion.div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  </MovingBorder>
                </GlareCard>
              ))}
            </div>
          </div>
        </section>

        {/* Proficiency Stats */}
        <section className="px-4 py-20 bg-gradient-to-b from-transparent to-cyan-500/5">
          <div className="max-w-4xl mx-auto">
            <FadeInUp>
              <h2 className="text-4xl font-bold text-center mb-12">
                <span className="text-gradient">Core Strengths</span>
              </h2>
            </FadeInUp>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Blockchain & Web3",
                  description:
                    "Smart contract development, DeFi protocols, Solidity, and Web3.js expertise",
                },
                {
                  title: "Full-Stack Development",
                  description:
                    "End-to-end architecture from frontend to backend with modern tech stacks",
                },
                {
                  title: "Team Leadership",
                  description:
                    "Leading engineering teams, mentoring junior developers, and fostering innovation",
                },
                {
                  title: "Problem Solving",
                  description:
                    "Complex system design, optimization, and scalable solution architecture",
                },
              ].map((strength, idx) => (
                <motion.div
                  key={strength.title}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="glass rounded-lg p-6 border-l-4 border-cyan-400"
                >
                  <h3 className="text-xl font-bold text-cyan-400 mb-2">
                    {strength.title}
                  </h3>
                  <p className="text-gray-300">{strength.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-20">
          <div className="max-w-2xl mx-auto text-center">
            <FadeInUp>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Want to see these skills in action?
              </h2>
              <p className="text-gray-300 mb-8">
                Check out my experience and projects
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="/experience"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-lg hover:shadow-lg transition-all cursor-pointer"
                >
                  View Experience
                </motion.a>
                <motion.a
                  href="/contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border-2 border-cyan-400 text-cyan-400 font-bold rounded-lg hover:bg-cyan-500/10 transition-all cursor-pointer"
                >
                  Get in Touch
                </motion.a>
              </div>
            </FadeInUp>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
