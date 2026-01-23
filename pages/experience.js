import Head from "next/head";
import { motion } from "framer-motion";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { FadeInUp } from "../components/animations";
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
        {/* Header */}
        <section className="min-h-[50vh] flex items-center justify-center px-4 py-20">
          <div className="max-w-4xl w-full text-center">
            <FadeInUp>
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="text-gradient">My Journey</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                5+ years delivering innovative solutions
              </p>
            </FadeInUp>
          </div>
        </section>

        {/* Timeline */}
        <section className="px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-12">
              {experience.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="glass rounded-lg p-8 hover:shadow-lg hover:shadow-cyan-500/20 transition-all border-l-4 border-cyan-400"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-cyan-400">
                        {exp.position}
                      </h3>
                      {exp.link ? (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 font-semibold mt-1 hover:text-cyan-300 hover:underline transition-colors inline-block"
                        >
                          {exp.company} ↗
                        </a>
                      ) : (
                        <p className="text-blue-400 font-semibold mt-1">
                          {exp.company}
                        </p>
                      )}
                    </div>
                    <div className="md:col-span-2 text-right md:text-left">
                      <p className="text-gray-400 text-sm mb-1">{exp.date}</p>
                      <span className="inline-block px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-xs">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {exp.highlights.map((highlight, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-gray-300"
                      >
                        <span className="text-cyan-400 font-bold mt-1">→</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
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
