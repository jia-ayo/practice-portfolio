import Head from "next/head";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaXTwitter,
  FaEnvelope,
  FaDiscord,
} from "react-icons/fa";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import {
  FadeInUp,
  SlideInFromLeft,
  SlideInFromRight,
} from "../components/animations";
import { MovingBorder } from "../components/MovingBorder";
import { personalInfo } from "../data/portfolio";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send data to a backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <>
      <Head>
        <title>Contact - Joshua Ilori</title>
        <meta name="description" content="Get in touch with me" />
      </Head>

      <Navigation />

      <main className="relative z-10 pt-20">
        {/* Header */}
        <section className="min-h-[40vh] flex items-center justify-center px-4 py-20">
          <div className="max-w-4xl w-full text-center">
            <FadeInUp>
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="text-gradient">Let's Connect</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Have a project in mind? Or just want to chat about tech?
              </p>
            </FadeInUp>
          </div>
        </section>

        {/* Main Contact Section */}
        <section className="px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <SlideInFromLeft>
                <MovingBorder className="rounded-lg overflow-hidden">
                  <div className="glass rounded-lg p-8">
                    <h2 className="text-3xl font-bold mb-8 text-gradient">
                      Send me a message
                    </h2>

                    {submitted && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mb-6 p-4 bg-green-500/20 border border-green-500/50 text-green-300 rounded-lg text-center"
                      >
                        ✓ Message sent successfully! I'll get back to you soon.
                      </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">
                          Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-dark-card border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-all"
                          placeholder="Your name"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-dark-card border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-all"
                          placeholder="your@email.com"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">
                          Subject
                        </label>
                        <input
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-dark-card border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-all"
                          placeholder="What's this about?"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">
                          Message
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows="6"
                          className="w-full px-4 py-3 bg-dark-card border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-all resize-none"
                          placeholder="Tell me more..."
                        ></textarea>
                      </div>

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full px-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
                      >
                        Send Message
                      </motion.button>
                    </form>
                  </div>
                </MovingBorder>
              </SlideInFromLeft>

              {/* Contact Info */}
              <SlideInFromRight>
                <div className="space-y-8">
                  {/* Direct Contact */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="glass rounded-lg p-8"
                  >
                    <h3 className="text-2xl font-bold text-gradient mb-6">
                      Direct Contact
                    </h3>

                    <div className="space-y-4">
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="flex items-center gap-4 p-4 bg-cyan-500/10 rounded-lg hover:bg-cyan-500/20 transition-all group cursor-pointer"
                      >
                        <FaEnvelope className="text-2xl text-cyan-400 group-hover:scale-110 transition-transform" />
                        <div>
                          <p className="text-sm text-gray-400">Email</p>
                          <p className="text-lg font-semibold text-white group-hover:text-cyan-300">
                            {personalInfo.email}
                          </p>
                        </div>
                      </a>

                      <div className="p-4 bg-blue-500/10 rounded-lg">
                        <p className="text-sm text-gray-400">Phone</p>
                        <p className="text-lg font-semibold text-white">
                          {personalInfo.phone}
                        </p>
                      </div>

                      <div className="p-4 bg-blue-500/10 rounded-lg">
                        <p className="text-sm text-gray-400">Location</p>
                        <p className="text-lg font-semibold text-white">
                          {personalInfo.location}
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Social Links */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="glass rounded-lg p-8"
                  >
                    <h3 className="text-2xl font-bold text-gradient mb-6">
                      Connect with me
                    </h3>

                    <div className="grid grid-cols-2 gap-4">
                      <motion.a
                        href={personalInfo.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center justify-center gap-2 p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-lg hover:from-cyan-500/20 hover:to-blue-500/20 transition-all"
                      >
                        <FaGithub className="text-2xl text-cyan-400" />
                        <span className="font-semibold text-gray-300">
                          GitHub
                        </span>
                      </motion.a>

                      <motion.a
                        href={personalInfo.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center justify-center gap-2 p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-lg hover:from-cyan-500/20 hover:to-blue-500/20 transition-all"
                      >
                        <FaLinkedin className="text-2xl text-cyan-400" />
                        <span className="font-semibold text-gray-300">
                          LinkedIn
                        </span>
                      </motion.a>

                      <motion.a
                        href={personalInfo.social.x}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center justify-center gap-2 p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-lg hover:from-cyan-500/20 hover:to-blue-500/20 transition-all"
                      >
                        <FaXTwitter className="text-2xl text-cyan-400" />
                        <span className="font-semibold text-gray-300">
                          X
                        </span>
                      </motion.a>

                      <motion.a
                        href={`https://discord.com/users/${personalInfo.social.discord}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center justify-center gap-2 p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-lg hover:from-cyan-500/20 hover:to-blue-500/20 transition-all"
                      >
                        <FaDiscord className="text-2xl text-cyan-400" />
                        <span className="font-semibold text-gray-300">
                          Discord
                        </span>
                      </motion.a>

                      <motion.a
                        href={personalInfo.social.portfolio}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center justify-center gap-2 p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-lg hover:from-cyan-500/20 hover:to-blue-500/20 transition-all"
                      >
                        <span className="text-2xl">🔗</span>
                        <span className="font-semibold text-gray-300">
                          Portfolio
                        </span>
                      </motion.a>
                    </div>
                  </motion.div>

                  {/* Quick Facts */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="glass rounded-lg p-8"
                  >
                    <div className="text-center mb-4">
                      <Image
                        src="/jiaImg.png"
                        alt="Joshua Ilori"
                        width={100}
                        height={100}
                        className="rounded-full mx-auto border-2 border-cyan-400"
                      />
                    </div>
                    <h3 className="text-2xl font-bold text-gradient mb-4 text-center">
                      About Me
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {personalInfo.summary}
                    </p>
                  </motion.div>
                </div>
              </SlideInFromRight>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-20 bg-gradient-to-b from-transparent to-cyan-500/5">
          <div className="max-w-2xl mx-auto text-center">
            <FadeInUp>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Looking forward to hearing from you!
              </h2>
              <p className="text-gray-300 mb-8">
                I typically respond within 24 hours
              </p>
            </FadeInUp>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
