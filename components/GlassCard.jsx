import { motion } from "framer-motion";
import Link from "next/link";

export default function GlassCard({
  icon: Icon,
  title,
  description,
  link = null,
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5, boxShadow: "0 20px 25px rgba(0, 255, 65, 0.2)" }}
      className="glass p-6 rounded-lg border-l-4 border-primary hover:border-accent transition-all group cursor-pointer h-full"
    >
      {Icon && (
        <motion.div
          className="text-primary text-3xl mb-3 group-hover:text-accent transition-colors"
          whileHover={{ scale: 1.2, rotate: 5 }}
        >
          <Icon />
        </motion.div>
      )}
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
      {link && (
        <Link href={link}>
          <motion.span
            className="inline-block mt-4 text-primary hover:text-accent transition-colors font-semibold"
            whileHover={{ x: 5 }}
          >
            Learn More →
          </motion.span>
        </Link>
      )}
    </motion.div>
  );
}
