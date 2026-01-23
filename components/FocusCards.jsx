import React, { useState } from "react";
import { motion } from "framer-motion";

export const FocusCards = ({ cards }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {cards.map((card, index) => (
        <motion.div
          key={index}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
          className="relative group h-80 rounded-lg overflow-hidden cursor-pointer"
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${card.src})` }}
          />

          {/* Overlay */}
          <motion.div
            className="absolute inset-0 bg-black/40"
            animate={{
              opacity: hoveredIndex === index ? 0.5 : 0.3,
            }}
            transition={{ duration: 0.3 }}
          />

          {/* Blur effect for non-hovered cards */}
          <motion.div
            className="absolute inset-0"
            animate={{
              backdropFilter:
                hoveredIndex !== null && hoveredIndex !== index
                  ? "blur(5px)"
                  : "blur(0px)",
            }}
            transition={{ duration: 0.3 }}
          />

          {/* Content */}
          <motion.div
            className="absolute inset-0 flex items-end p-6 z-10"
            animate={{
              scale: hoveredIndex === index ? 1.05 : 1,
            }}
            transition={{ duration: 0.3 }}
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                {card.title}
              </h3>
              {card.description && (
                <p className="text-gray-200 text-sm">{card.description}</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};
