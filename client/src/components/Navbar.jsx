function Navbar() {
  const navigateTo = (path) => {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <nav className="fixed w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div
          onClick={() => navigateTo('/')}
          className="cursor-pointer group flex items-center gap-2"
        >
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
            <span className="text-cyan-400 text-sm font-black">3</span>
          </div>
          <span className="text-xl font-black text-white font-mono group-hover:text-cyan-400 transition-colors tracking-widest">
            3SY
          </span>
        </div>

        <ul className="hidden md:flex gap-6 text-sm items-center font-mono text-gray-400">
          <li>
            <a href="#hero" className="hover:text-cyan-400 transition-colors">Home</a>
          </li>
          <li>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
          </li>
          <li>
            <a href="#ctf" className="hover:text-cyan-400 transition-colors">CTF</a>
          </li>
          <li>
            <a href="#certifications" className="hover:text-cyan-400 transition-colors">Certs</a>
          </li>
          <li>
            <a href="#blog" className="hover:text-cyan-400 transition-colors">Blog</a>
          </li>
          <li>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </li>
          <li>
            <button
              onClick={() => navigateTo('/admin')}
              className="px-3 py-1.5 border border-cyan-500/30 rounded-lg text-xs text-cyan-400 hover:bg-cyan-500/10 transition cursor-pointer tracking-wide"
            >
              Portal
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
