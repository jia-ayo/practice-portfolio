import { motion } from "framer-motion";

export default function ExperienceCard({ experience, index }) {
  const { company, title, period, achievements, skills } = experience;

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ x: 10 }}
      className="glass p-6 rounded-lg border-l-4 border-accent hover:border-primary transition-all"
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-xl font-bold text-primary">{title}</h3>
          <p className="text-accent text-sm font-semibold">{company}</p>
        </div>
        <span className="text-xs bg-dark-card px-3 py-1 rounded-full text-gray-400">
          {period}
        </span>
      </div>

      <ul className="space-y-2 mb-4">
        {achievements.map((achievement, i) => (
          <li key={i} className="text-gray-400 text-sm flex">
            <span className="text-primary mr-2">→</span>
            <span>{achievement}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <motion.span
            key={i}
            whileHover={{ scale: 1.05 }}
            className="text-xs px-2 py-1 bg-dark-card border border-primary border-opacity-30 rounded text-primary"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
