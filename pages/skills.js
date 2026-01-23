import Head from "next/head";
import { motion } from "framer-motion";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { FadeInUp, ScaleInOnScroll } from "../components/animations";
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
        {/* Header */}
        <section className="min-h-[40vh] flex items-center justify-center px-4 py-20">
          <div className="max-w-4xl w-full text-center">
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
        <section className="px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skills.map((skillCategory, idx) => (
                <ScaleInOnScroll key={skillCategory.category}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="glass rounded-lg p-8 hover:shadow-lg hover:shadow-blue-500/20 transition-all"
                  >
                    <h3 className="text-2xl font-bold text-gradient mb-6">
                      {skillCategory.category}
                    </h3>

                    <div className="flex flex-wrap gap-3 mb-5">
                      {skillCategory.items.map((item) => (
                        <motion.span
                          key={item}
                          whileHover={{ scale: 1.1, y: -2 }}
                          className="px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 rounded-full text-sm font-semibold border border-cyan-500/30 hover:border-cyan-400 transition-all cursor-default"
                        >
                          {item}
                        </motion.span>
                      ))}
                    </div>

                    {skillCategory.projects && (
                      <div className="border-t border-cyan-500/20 pt-4">
                        <p className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wide">
                          Featured Projects
                        </p>
                        <div className="space-y-1">
                          {skillCategory.projects.map((project) => (
                            <p
                              key={project}
                              className="text-sm text-gray-300 flex items-center gap-2"
                            >
                              <span className="text-cyan-400">•</span> {project}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </ScaleInOnScroll>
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
