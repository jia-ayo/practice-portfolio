import { motion } from "framer-motion";

export default function GradientText({ children, className = "" }) {
  return (
    <motion.h1
      className={`text-gradient font-bold ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.h1>
  );
}
