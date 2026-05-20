import { motion } from 'framer-motion';
import { achievements } from '../data/achievements';

function Achievements() {
  return (
    <section id="achievements" className="py-20 px-6 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold text-cyan-400 font-mono mb-2">
          &gt; Key Achievements
        </h2>
        <p className="text-gray-400">Milestones, awards, and industry recognitions</p>
      </motion.div>

      <div className="space-y-6 max-w-4xl mx-auto">
        {achievements.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="flex flex-col md:flex-row gap-4 p-6 rounded-xl border border-white/5 bg-black/30 backdrop-blur-sm relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-cyan-400" />
            <div className="flex-shrink-0 md:w-48">
              <span className="text-xs font-mono text-cyan-400 block mb-1">{item.date}</span>
              <span className="text-sm font-semibold text-purple-400 block">{item.organization}</span>
            </div>
            <div className="flex-grow">
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-gray-300 leading-relaxed">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Achievements;
