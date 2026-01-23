import Head from "next/head";
import { motion } from "framer-motion";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { FadeInUp } from "../components/animations";
import { GlareCard } from "../components/GlareCard";
import { MovingBorder } from "../components/MovingBorder";
import { ParticleBackground } from "../components/CursorEffects";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <>
      <Head>
        <title>Experience - Joshua Ilori</title>
        <meta
          name="description"
          content="My professional experience and achievements"
        />
      </Head>

      <Navigation />

      <main className="relative z-10 pt-20">
        <ParticleBackground />

        {/* Header */}
        <section className="min-h-[50vh] flex items-center justify-center px-4 py-20 relative overflow-hidden">
          {/* Animated background elements */}
          <motion.div
            className="absolute top-40 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
          />

          <div className="max-w-4xl w-full text-center relative z-10">
            <FadeInUp>
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="text-gradient">My Journey</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                5+ years of building, leading, and innovating
              </p>
            </FadeInUp>
          </div>
        </section>

        {/* Timeline */}
        <section className="px-4 py-20 relative">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-12">
              {experience.map((exp, idx) => (
                <GlareCard key={exp.id} className="overflow-hidden group">
                  <MovingBorder duration={6 + idx * 0.5} className="h-full">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1, duration: 0.6 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -5 }}
                      className="glass rounded-lg p-8 hover:shadow-2xl hover:shadow-cyan-500/30 transition-all border-l-4 border-cyan-400 relative overflow-hidden"
                    >
                      {/* Top right glow on hover */}
                      <motion.div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity -mr-20 -mt-20" />

                      <div className="relative z-10">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                          <div>
                            <motion.h3
                              whileHover={{ x: 5 }}
                              className="text-2xl font-bold text-cyan-400"
                            >
                              {exp.position}
                            </motion.h3>
                            {exp.link ? (
                              <motion.a
                                href={exp.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ color: "#22d3ee" }}
                                className="text-blue-400 font-semibold mt-1 hover:text-cyan-300 hover:underline transition-colors inline-block"
                              >
                                {exp.company} ↗
                              </motion.a>
                            ) : (
                              <p className="text-blue-400 font-semibold mt-1">
                                {exp.company}
                              </p>
                            )}
                          </div>
                          <div className="md:col-span-2 text-right md:text-left">
                            <p className="text-gray-400 text-sm mb-1">
                              {exp.date}
                            </p>
                            <motion.span
                              whileHover={{ scale: 1.1 }}
                              className="inline-block px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 rounded-full text-xs font-semibold"
                            >
                              {exp.type}
                            </motion.span>
                          </div>
                        </div>

                        <ul className="space-y-3 mb-6">
                          {exp.highlights.map((highlight, i) => (
                            <motion.li
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.3 + i * 0.05 }}
                              viewport={{ once: true }}
                              className="flex items-start gap-3 text-gray-300 group/highlight"
                            >
                              <motion.span
                                animate={{ x: [0, 3, 0] }}
                                transition={{
                                  duration: 1.5,
                                  repeat: Infinity,
                                  delay: i * 0.1,
                                }}
                                className="text-cyan-400 font-bold mt-1 flex-shrink-0"
                              >
                                ◆
                              </motion.span>
                              <span className="group-hover/highlight:text-cyan-300 transition-colors">
                                {highlight}
                              </span>
                            </motion.li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill, i) => (
                            <motion.span
                              key={skill}
                              initial={{ opacity: 0, scale: 0.8 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.4 + i * 0.05 }}
                              viewport={{ once: true }}
                              whileHover={{
                                scale: 1.1,
                                backgroundColor: "rgba(6, 182, 212, 0.3)",
                              }}
                              className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-medium transition-all"
                            >
                              {skill}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </MovingBorder>
                </GlareCard>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-20 bg-gradient-to-b from-transparent to-cyan-500/5">
          <div className="max-w-2xl mx-auto text-center">
            <FadeInUp>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to collaborate?
              </h2>
              <p className="text-gray-300 mb-8">
                Let's discuss your next project
              </p>
              <motion.a
                href="mailto:milkjia11@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-lg hover:shadow-lg transition-all cursor-pointer"
              >
                Send me an Email
              </motion.a>
            </FadeInUp>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
