import React from "react";
import { motion } from "framer-motion";

export const FluidCursor = () => {
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* Main cursor glow */}
      <motion.div
        animate={{ x: mousePosition.x - 20, y: mousePosition.y - 20 }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
        className="fixed w-10 h-10 pointer-events-none z-50"
      >
        <div className="w-full h-full bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full blur-xl opacity-30" />
      </motion.div>

      {/* Secondary cursor */}
      <motion.div
        animate={{ x: mousePosition.x - 8, y: mousePosition.y - 8 }}
        transition={{ type: "spring", stiffness: 800, damping: 30 }}
        className="fixed w-4 h-4 pointer-events-none z-50"
      >
        <div className="w-full h-full border-2 border-cyan-400 rounded-full" />
      </motion.div>
    </>
  );
};

export const ParticleBackground = () => {
  const particles = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 bg-cyan-400/30 rounded-full"
          initial={{
            x: `${particle.x}%`,
            y: `${particle.y}%`,
            opacity: 0,
          }}
          animate={{
            y: `${particle.y - 100}%`,
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export const OrbitingElements = () => {
  return (
    <div className="relative w-full h-96 flex items-center justify-center">
      {/* Center dot */}
      <motion.div
        className="absolute w-3 h-3 bg-cyan-400 rounded-full"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {/* Orbits */}
      {[1, 2, 3].map((orbit) => (
        <motion.div
          key={orbit}
          className="absolute border border-cyan-500/20 rounded-full"
          style={{
            width: `${80 + orbit * 40}px`,
            height: `${80 + orbit * 40}px`,
          }}
          animate={{ rotate: 360 }}
          transition={{
            duration: 20 - orbit * 4,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {/* Orbiting elements */}
          <motion.div
            className="absolute w-2 h-2 bg-blue-400 rounded-full top-0 left-1/2 transform -translate-x-1/2"
            animate={{ rotate: -360 }}
            transition={{
              duration: 20 - orbit * 4,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </motion.div>
      ))}
    </div>
  );
};
