import Head from "next/head";
import Image from "next/image";
import { motion } from "framer-motion";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import {
  FadeInUp,
  SlideInFromLeft,
  SlideInFromRight,
  ScaleInOnScroll,
} from "../components/animations";
import { personalInfo, education } from "../data/portfolio";

export default function About() {
  return (
    <>
      <Head>
        <title>About - Joshua Ilori</title>
        <meta
          name="description"
          content="Learn more about Joshua Ilori, Software Engineer and Team Lead"
        />
      </Head>

      <Navigation />

      <main className="relative z-10 pt-20">
        {/* Hero Section */}
        <section className="min-h-[80vh] flex items-center justify-center px-4 py-20 bg-gradient-to-b from-slate-900 via-dark-bg to-transparent">
          <div className="max-w-6xl w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Profile Image */}
              <FadeInUp>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex justify-center"
                >
                  <div className="relative w-80 h-80 rounded-3xl overflow-hidden border-4 border-cyan-400 shadow-2xl shadow-cyan-500/60 group">
                    <Image
                      src="/jiaImg.png"
                      alt="Joshua Ilori"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </motion.div>
              </FadeInUp>

              {/* Content */}
              <FadeInUp>
                <div>
                  <h1 className="text-6xl md:text-7xl font-bold mb-6">
                    <span className="text-gradient">Joshua Ilori</span>
                  </h1>
                  <p className="text-2xl text-cyan-400 font-semibold mb-6">
                    Software Engineer | Team Lead | Blockchain Developer
                  </p>
                  <p className="text-lg text-gray-300 leading-relaxed mb-8">
                    Crafting innovative solutions through cutting-edge
                    technology and visionary leadership. Specialized in
                    blockchain development, full-stack engineering, and building
                    high-performing teams that deliver extraordinary results.
                  </p>
                  <div className="flex gap-3 flex-wrap mb-8">
                    <span className="px-4 py-2 bg-cyan-500/20 border border-cyan-400 text-cyan-300 rounded-lg font-semibold">
                      🚀 Innovation
                    </span>
                    <span className="px-4 py-2 bg-blue-500/20 border border-blue-400 text-blue-300 rounded-lg font-semibold">
                      ⚡ Excellence
                    </span>
                    <span className="px-4 py-2 bg-cyan-500/20 border border-cyan-400 text-cyan-300 rounded-lg font-semibold">
                      👥 Leadership
                    </span>
                    <span className="px-4 py-2 bg-blue-500/20 border border-blue-400 text-blue-300 rounded-lg font-semibold">
                      🔗 Blockchain
                    </span>
                  </div>
                  <div className="flex gap-4">
                    <motion.a
                      href="/experience"
                      whileHover={{ scale: 1.05 }}
                      className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-lg"
                    >
                      View Experience
                    </motion.a>
                    <motion.a
                      href="/contact"
                      whileHover={{ scale: 1.05 }}
                      className="px-6 py-3 border-2 border-cyan-400 text-cyan-400 font-bold rounded-lg"
                    >
                      Get in Touch
                    </motion.a>
                  </div>
                </div>
              </FadeInUp>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="px-4 py-20">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Left Side - Text */}
              <SlideInFromLeft delay={0.2}>
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 text-cyan-400">
                    Who I Am
                  </h2>
                  <p className="text-gray-300 text-lg mb-4 leading-relaxed">
                    I'm Joshua Ilori, a passionate software engineer and team
                    lead with expertise in blockchain development, full-stack
                    engineering, and cloud infrastructure. With over 3 years of
                    professional experience, I've led diverse teams and
                    delivered cutting-edge solutions across multiple domains.
                  </p>
                  <p className="text-gray-300 text-lg mb-4 leading-relaxed">
                    My journey in tech started with a fascination for building
                    scalable systems. Today, I specialize in Next.js, blockchain
                    technologies (Solidity, Rust), and AWS, helping
                    organizations transform their ideas into reality.
                  </p>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    When I'm not coding, you'll find me mentoring junior
                    developers, exploring new technologies, or contributing to
                    open-source projects.
                  </p>
                </div>
              </SlideInFromLeft>

              {/* Right Side - Stats & Info */}
              <SlideInFromRight delay={0.4}>
                <div className="space-y-6">
                  <ScaleInOnScroll>
                    <div className="glass rounded-lg p-6">
                      <h3 className="text-2xl font-bold text-cyan-400 mb-4">
                        Quick Facts
                      </h3>
                      <ul className="space-y-3 text-gray-300">
                        <li className="flex items-start gap-3">
                          <span className="text-cyan-400 font-bold">📍</span>
                          <span>
                            <strong>Location:</strong> Nigeria
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-cyan-400 font-bold">📧</span>
                          <span>
                            <strong>Email:</strong> {personalInfo.email}
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-cyan-400 font-bold">📱</span>
                          <span>
                            <strong>Phone:</strong> {personalInfo.phone}
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-cyan-400 font-bold">🎓</span>
                          <span>
                            <strong>DOB:</strong> {personalInfo.dob}
                          </span>
                        </li>
                      </ul>
                    </div>
                  </ScaleInOnScroll>

                  <ScaleInOnScroll>
                    <div className="glass rounded-lg p-6">
                      <h3 className="text-2xl font-bold text-blue-400 mb-4">
                        Core Strengths
                      </h3>
                      <ul className="space-y-2 text-gray-300">
                        <li className="flex items-center gap-2">
                          <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                          Full-Stack Development
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                          Blockchain Integration
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                          Team Leadership
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-2 h-2 bg-cyan-400 rounded-full" />
                          Cloud Architecture
                        </li>
                      </ul>
                    </div>
                  </ScaleInOnScroll>
                </div>
              </SlideInFromRight>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="px-4 py-20 bg-gradient-to-b from-transparent to-cyan-500/5">
          <div className="max-w-5xl mx-auto">
            <FadeInUp className="mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
                <span className="text-gradient">Education</span>
              </h2>
              <p className="text-center text-gray-300 text-lg">
                Continuous learning and growth
              </p>
            </FadeInUp>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="glass rounded-lg p-8 hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
                >
                  <div className="text-5xl mb-4">🎓</div>
                  <h3 className="text-2xl font-bold text-cyan-400 mb-2">
                    {edu.degree}
                  </h3>
                  <p className="text-blue-400 font-semibold mb-2">
                    {edu.field}
                  </p>
                  <p className="text-gray-400 mb-3">{edu.school}</p>
                  <p className="text-gray-500 text-sm mb-4">{edu.year}</p>
                  <div className="flex flex-wrap gap-2">
                    {edu.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm"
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

        {/* Values Section */}
        <section className="px-4 py-20">
          <div className="max-w-5xl mx-auto">
            <FadeInUp className="mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
                <span className="text-gradient">My Values</span>
              </h2>
            </FadeInUp>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: "🎯",
                  title: "Excellence",
                  description:
                    "Striving for the highest quality in everything I build.",
                },
                {
                  icon: "🤝",
                  title: "Collaboration",
                  description:
                    "Believing in the power of teamwork and collective growth.",
                },
                {
                  icon: "🚀",
                  title: "Innovation",
                  description:
                    "Constantly exploring new technologies and methodologies.",
                },
              ].map((value, i) => (
                <ScaleInOnScroll key={i}>
                  <div className="glass rounded-lg p-8 text-center hover:scale-105 transition-transform">
                    <div className="text-5xl mb-4">{value.icon}</div>
                    <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-300">{value.description}</p>
                  </div>
                </ScaleInOnScroll>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
