import Hero from '../components/Hero';
import About from '../components/About';
import Certifications from '../components/Certifications';
import Achievements from '../components/Achievements';
import CTF from '../components/CTF';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Github from '../components/Github';
import Blog from '../components/Blog';
import Contact from '../components/Contact';
import StarsCanvas from '../components/StarsCanvas';
import Globe from '../components/Globe';
import Terminal from '../components/Terminal';
import Chatbot from '../components/Chatbot';

function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050816]">
      <StarsCanvas />
      
      <div className="relative z-10">
        <Hero />
        
        {/* 3D Globe section with information */}
        <section className="py-20 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-cyan-400 font-mono mb-6">&gt; Global Attack Map</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Visualizing network payloads, live vulnerability telemetry, and simulated target intrusion vectors. 
              Drag or hover on the interactive radar canvas to rotate the sphere projection.
            </p>
            <div className="flex gap-4 mt-6">
              <span className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                Telemetry Live
              </span>
              <span className="flex items-center gap-2 text-xs font-mono text-purple-400">
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
                Secure Sockets Active
              </span>
            </div>
          </div>
          <Globe />
        </section>

        <About />

        {/* Terminal section */}
        <section className="py-20 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-cyan-400 font-mono mb-2">&gt; Command Line Console</h2>
            <p className="text-gray-400">Interact with the core systems via custom security commands</p>
          </div>
          <Terminal />
        </section>

        <Skills />
        <Projects />
        <CTF />
        <Certifications />
        <Achievements />
        <Github />
        <Blog />
        <Contact />
      </div>

      {/* Floating Chatbot Assistant */}
      <Chatbot />
    </div>
  );
}

export default Home;
