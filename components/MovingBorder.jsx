import React from "react";
import { motion } from "framer-motion";

export const MovingBorder = ({
  children,
  duration = 5,
  rx = "30px",
  ry = "30px",
  className = "",
}) => {
  const svgVariants = {
    animate: {
      strokeDashoffset: [0, -1000],
      transition: {
        duration: duration,
        repeat: Infinity,
        linear: true,
        ease: "linear",
      },
    },
  };

  return (
    <motion.div
      className={`relative rounded-lg overflow-hidden group ${className}`}
    >
      <svg
        width="100%"
        height="100%"
        className="absolute inset-0 pointer-events-none"
        viewBox="0 0 400 400"
        preserveAspectRatio="none"
      >
        <motion.rect
          width="100%"
          height="100%"
          rx={rx}
          ry={ry}
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="2"
          strokeDasharray={1000}
          variants={svgVariants}
          animate="animate"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
      </svg>
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
