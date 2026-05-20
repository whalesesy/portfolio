import { motion } from 'framer-motion';
import { ctfShowcase } from '../data/ctf';

function CTF() {
  return (
    <section id="ctf" className="py-20 px-6 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold text-cyan-400 font-mono mb-2">
          &gt; CTF Operations
        </h2>
        <p className="text-gray-400">Capture The Flag writeups, stats, and live logs</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {ctfShowcase.map((event, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="border border-cyan-500/20 bg-black/60 rounded-xl p-6 font-mono"
          >
            <div className="flex justify-between items-center border-b border-cyan-500/20 pb-4 mb-4">
              <div>
                <span className="text-xs text-purple-400 font-semibold">[EVENT]</span>
                <h3 className="text-lg font-bold text-white">{event.event}</h3>
              </div>
              <div className="text-right">
                <div className="text-cyan-400 font-bold">{event.rank}</div>
                <div className="text-xs text-gray-500">{event.score}</div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="text-xs text-gray-400 mb-2">// SOLVED CHALLENGES</div>
              {event.challenges.map((chal, cIdx) => (
                <div key={cIdx} className="bg-cyan-950/20 border border-cyan-500/10 p-3 rounded hover:border-cyan-400/40 transition-colors">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-cyan-300 font-semibold text-sm">{chal.name}</span>
                    <span className="text-xs text-purple-400">+{chal.points} pts</span>
                  </div>
                  <p className="text-xs text-gray-400 leading-normal">{chal.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default CTF;
