import { motion } from 'framer-motion';
import { certifications } from '../data/certifications';

function Certifications() {
  return (
    <section id="certifications" className="py-20 px-6 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold text-cyan-400 font-mono mb-2">
          &gt; Certifications
        </h2>
        <p className="text-gray-400">Validated professional credentials and security achievements</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            whileHover={{ y: -5 }}
            className="bg-black/40 border border-white/10 rounded-xl p-6 relative overflow-hidden backdrop-blur-md hover:border-cyan-500/50 transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 blur-3xl pointer-events-none rounded-full" />
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 flex-shrink-0 bg-white/5 rounded-lg flex items-center justify-center p-2 border border-white/10">
                {cert.badge ? (
                  <img src={cert.badge} alt={cert.title} className="object-contain max-h-full max-w-full" onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }} />
                ) : null}
                <span className="text-2xl text-cyan-400 font-mono hidden">🛡</span>
              </div>
              <div>
                <h3 className="font-bold text-white text-lg leading-snug">{cert.title}</h3>
                <p className="text-sm text-cyan-400 font-mono">{cert.issuer}</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4">{cert.description}</p>
            <div className="flex justify-between items-center text-xs font-mono text-gray-500 border-t border-white/5 pt-4">
              <span>Issued: {cert.date}</span>
              <a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className="text-cyan-400 hover:underline"
              >
                Verify &gt;
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
