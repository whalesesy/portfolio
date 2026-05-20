import { motion } from 'framer-motion';
import { skills } from '../data/skills';

function Skills() {
  return (
    <section id="skills" className="py-20 px-6 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold text-cyan-400 font-mono mb-2">
          &gt; Skills Inventory
        </h2>
        <p className="text-gray-400">Technological capabilities, security frameworks, and tools</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {skills.map((cat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className="border border-white/5 bg-black/20 p-6 rounded-xl backdrop-blur-sm"
          >
            <h3 className="text-lg font-bold text-white mb-4 border-b border-cyan-500/20 pb-2 font-mono">
              {cat.category}
            </h3>
            <ul className="space-y-3">
              {cat.items.map((skill, sIdx) => (
                <li key={sIdx} className="flex justify-between items-center text-sm">
                  <span className="text-gray-300">{skill.name}</span>
                  <span className="text-xs bg-cyan-950/40 text-cyan-400 px-2 py-0.5 rounded font-mono border border-cyan-400/20">
                    {skill.level}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
