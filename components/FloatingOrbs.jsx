import { motion } from "framer-motion";

export default function FloatingOrbs() {
  const orbs = [
    { size: 300, duration: 20, delay: 0, x: -150, y: -150 },
    { size: 200, duration: 15, delay: 2, x: 100, y: -100 },
    { size: 150, duration: 25, delay: 5, x: -100, y: 100 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full mix-blend-screen filter blur-3xl opacity-20"
          style={{
            background: i % 2 === 0 ? "#00ff41" : "#00d9ff",
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
          }}
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
