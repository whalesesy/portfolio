import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';

function Hero() {
  return (
    <section id="hero" className="h-screen flex items-center justify-center relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-600/10 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="text-center z-10 px-6 max-w-4xl mx-auto"
      >
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/20 text-xs font-mono text-cyan-400"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          Available for cybersecurity projects & collaborations
        </motion.div>

        {/* Main name */}
        <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tight">
          <span className="bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
            3SY
          </span>
        </h1>

        {/* Typewriter role */}
        <div className="h-10 mb-6">
          <TypeAnimation
            sequence={[
              'Cybersecurity Engineer',
              1500,
              'AI Security Researcher',
              1500,
              'Full-Stack Developer',
              1500,
              'Digital Forensics Analyst',
              1500,
              'CTF Player & Security Hacker',
              1500,
            ]}
            wrapper="span"
            speed={55}
            className="text-xl md:text-2xl font-mono text-cyan-400"
            repeat={Infinity}
          />
        </div>

        {/* Tagline */}
        <p className="max-w-2xl mx-auto text-gray-300 text-base md:text-lg leading-relaxed mb-4">
          Building intelligent security systems, AI-powered defense tools, and scalable modern applications focused on real-world cybersecurity challenges.
        </p>

        {/* Technical identity */}
        <div className="flex flex-wrap gap-2 justify-center mb-10 text-xs font-mono">
          {[
            'AI & Adversarial Security',
            'Ethical Hacking & CTFs',
            'MERN Stack Development',
            'Digital Forensics & OSINT',
            'Secure Backend Systems',
            'ML for Cybersecurity',
          ].map((tag) => (
            <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-gray-400 hover:border-cyan-500/40 hover:text-cyan-400 transition-colors">
              {tag}
            </span>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 rounded-xl text-sm font-semibold tracking-wide shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all"
          >
            View Projects
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="px-8 py-3 border border-cyan-500/50 hover:bg-cyan-500/10 rounded-xl text-sm font-semibold tracking-wide transition-all"
          >
            Contact Me
          </motion.a>
          <motion.a
            href="https://medium.com/@celebwari27"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="px-8 py-3 border border-purple-500/50 hover:bg-purple-500/10 rounded-xl text-sm font-semibold tracking-wide text-purple-300 transition-all"
          >
            Read My Blog
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
