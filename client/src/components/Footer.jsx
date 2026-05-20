import { FaGithub, FaTwitter, FaMedium } from 'react-icons/fa';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-black/50 py-10 relative z-10 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <div className="text-white font-black text-lg tracking-widest mb-1">3SY</div>
          <p className="text-gray-500">© {year} 3SY. Cybersecurity Engineer & AI Researcher.</p>
          <p className="mt-1 text-cyan-500/40">Built with React · Express · MongoDB · Three.js</p>
        </div>

        <div className="flex gap-5 text-gray-500">
          <a href="https://github.com/whalesesy" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 text-xs">
            <FaGithub size={16} /> whalesesy
          </a>
          <a href="https://medium.com/@celebwari27" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 text-xs">
            <FaMedium size={16} /> @celebwari27
          </a>
          <a href="https://x.com/whales_esy0227" target="_blank" rel="noreferrer" className="hover:text-purple-400 transition-colors flex items-center gap-1.5 text-xs">
            <FaTwitter size={16} /> @whales_esy0227
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
