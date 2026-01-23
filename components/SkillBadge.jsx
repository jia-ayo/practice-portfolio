import { motion } from "framer-motion";

export default function SkillBadge({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{
        scale: 1.1,
        boxShadow: "0 0 20px rgba(0, 255, 65, 0.5)",
      }}
      className="px-4 py-2 glass rounded-full border border-primary border-opacity-30 hover:border-primary hover:border-opacity-100 transition-all cursor-pointer"
    >
      <span className="text-sm font-semibold text-primary group-hover:text-accent">
        {skill}
      </span>
    </motion.div>
  );
}
