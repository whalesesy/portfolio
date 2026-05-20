import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

function Projects() {
  return (
    <section id="projects" className="py-20 px-6 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold text-cyan-400 font-mono mb-2">
          &gt; Security Projects
        </h2>
        <p className="text-gray-400">Open-source tools, cybersecurity modules, and AI agents</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((proj, idx) => (
          <motion.div
            key={proj.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
            className="bg-black/30 border border-white/5 hover:border-cyan-500/30 p-6 rounded-xl flex flex-col justify-between backdrop-blur-sm transition-all duration-300 group"
          >
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="px-3 py-1 bg-cyan-950/40 border border-cyan-400/20 text-cyan-300 text-xs rounded-full font-mono">
                  {proj.category}
                </span>
                <span className={`text-xs font-mono px-2 py-0.5 rounded ${
                  proj.difficulty === 'Hard' ? 'text-red-400 bg-red-950/20' : 'text-yellow-400 bg-yellow-950/20'
                }`}>
                  {proj.difficulty}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                {proj.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {proj.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {proj.tags.map((tag, tagIdx) => (
                  <span key={tagIdx} className="text-xs bg-white/5 text-gray-300 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 border-t border-white/5 pt-4 mt-auto">
              <a
                href={proj.github}
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-white flex items-center gap-1 text-sm transition-colors"
              >
                <FaGithub size={16} /> Code
              </a>
              {proj.live && proj.live !== '#' && (
                <a
                  href={proj.live}
                  target="_blank"
                  rel="noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 text-sm transition-colors"
                >
                  <FaExternalLinkAlt size={14} /> Live Demo
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
