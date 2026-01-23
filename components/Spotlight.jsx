import React from "react";
import { motion } from "framer-motion";

export const Spotlight = ({ className = "", fill = "white" }) => {
  return (
    <svg
      className={`pointer-events-none absolute z-0 h-full w-full ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={`spotlight-${fill}`}>
          <stop stopColor={fill} stopOpacity="0.2" offset="0%" />
          <stop stopColor={fill} stopOpacity="0.1" offset="75%" />
          <stop stopColor={fill} stopOpacity="0" offset="100%" />
        </radialGradient>
      </defs>
      <motion.circle
        cx="50%"
        cy="50%"
        r="40%"
        fill={`url(#spotlight-${fill})`}
        animate={{
          r: ["30%", "50%", "30%"],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </svg>
  );
};

export const SpotlightCard = ({ children, className = "" }) => {
  return (
    <motion.div
      className={`relative group rounded-lg overflow-hidden ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <Spotlight className="absolute inset-0" fill="cyan" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
