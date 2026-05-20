import { motion } from 'framer-motion';

function About() {
  const focusAreas = [
    'AI & Adversarial Security',
    'Ethical Hacking & CTFs',
    'MERN Stack Development',
    'Digital Forensics & OSINT',
    'Secure Backend Systems',
    'Machine Learning for Cybersecurity',
  ];

  return (
    <section id="about" className="py-20 px-6 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center"
      >
        {/* Bio text */}
        <div>
          <h2 className="text-4xl font-bold text-cyan-400 mb-6 font-mono">
            &gt; Who is 3SY?
          </h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            I am a passionate <span className="text-white font-semibold">software engineer and cybersecurity enthusiast</span> focused on building secure, intelligent, and scalable systems. My work combines <span className="text-cyan-400">AI, cybersecurity, full-stack development, and digital forensics</span> to create solutions that solve real-world security challenges.
          </p>
          <p className="text-gray-300 leading-relaxed mb-4">
            With experience in web development, adversarial AI security, cryptography, OSINT, and system defense, I enjoy developing projects that push beyond traditional software engineering — from AI-powered phishing detection systems to prompt injection firewalls and security-focused applications.
          </p>
          <p className="text-gray-300 leading-relaxed mb-8">
            My goal is to grow into a leading <span className="text-cyan-400">cybersecurity and AI engineer</span> while building impactful technologies that improve digital security and help organizations defend against emerging threats.
          </p>

          {/* Focus areas */}
          <div>
            <p className="text-xs font-mono text-gray-500 uppercase mb-3 tracking-widest">Focused On:</p>
            <div className="flex flex-wrap gap-2">
              {focusAreas.map((area) => (
                <span
                  key={area}
                  className="text-xs px-3 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-950/20 text-cyan-300 font-mono hover:border-cyan-400/50 transition-colors"
                >
                  • {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Identity card */}
        <div className="relative group flex justify-center">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-2xl blur-2xl opacity-20 group-hover:opacity-35 transition duration-1000 pointer-events-none" />
          <div className="relative w-full max-w-sm rounded-2xl border border-cyan-400/20 bg-black/60 backdrop-blur-md overflow-hidden p-8 text-center">
            {/* Top border glow line */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

            {/* Avatar placeholder */}
            <div className="w-28 h-28 rounded-full border-2 border-cyan-400/50 flex items-center justify-center mb-5 mx-auto bg-cyan-950/40 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
              <span className="text-5xl text-cyan-400">⬡</span>
            </div>

            <h3 className="text-2xl font-black text-white mb-1 tracking-wide">3SY</h3>
            <p className="text-sm text-cyan-400 font-mono mb-1">Cybersecurity Engineer</p>
            <p className="text-xs text-gray-500 font-mono mb-6">github.com/whalesesy</p>

            {/* Terminal-style bio snippet */}
            <div className="border border-cyan-500/15 bg-black/60 rounded-lg p-4 text-left font-mono text-xs text-gray-400">
              <span className="text-purple-400">root@3sy:~#</span> whoami<br />
              <span className="text-gray-500">name:</span> <span className="text-white">3SY</span><br />
              <span className="text-gray-500">role:</span> <span className="text-cyan-300">Security Engineer & AI Researcher</span><br />
              <span className="text-gray-500">status:</span> <span className="text-green-400">Building & Breaking Systems</span>
            </div>

            {/* Links */}
            <div className="flex justify-center gap-4 mt-6 text-xs font-mono">
              <a href="https://github.com/whalesesy" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">GitHub</a>
              <span className="text-gray-700">|</span>
              <a href="https://medium.com/@celebwari27" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">Medium</a>
              <span className="text-gray-700">|</span>
              <a href="https://x.com/whales_esy0227" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-purple-400 transition-colors">X / Twitter</a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default About;
