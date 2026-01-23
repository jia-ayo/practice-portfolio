import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";
import { personalInfo } from "../data/portfolio";

export default function Footer() {
  const socialLinks = [
    {
      icon: FaLinkedin,
      href: personalInfo.social.linkedin,
      label: "LinkedIn",
    },
    { icon: FaGithub, href: personalInfo.social.github, label: "GitHub" },
    { icon: FaEnvelope, href: `mailto:${personalInfo.email}`, label: "Email" },
    { icon: FaPhone, href: `tel:${personalInfo.phone}`, label: "Phone" },
  ];

  return (
    <footer className="bg-gradient-to-t from-slate-950 to-slate-900 border-t border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-white font-bold text-lg mb-4">Joshua Ilori</h3>
            <p className="text-gray-400 text-sm">
              Software Engineer | Team Lead | Blockchain Developer
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a href="/" className="hover:text-cyan-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="hover:text-cyan-400 transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/experience"
                  className="hover:text-cyan-400 transition-colors"
                >
                  Experience
                </a>
              </li>
              <li>
                <a
                  href="/skills"
                  className="hover:text-cyan-400 transition-colors"
                >
                  Skills
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-white font-bold text-lg mb-4">Connect</h3>
            <div className="flex gap-4">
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
                    title={link.label}
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent my-8" />

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 text-sm"
        >
          <p>
            &copy; 2026 Joshua Ilori. All rights reserved. Built with Next.js &
            Framer Motion.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
