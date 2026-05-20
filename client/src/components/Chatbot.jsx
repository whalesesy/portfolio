import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRobot, FaTimes, FaPaperPlane } from 'react-icons/fa';

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Aegis-AI online. I'm 3SY's security assistant. Ask me about projects, certifications, CTFs, or how to get in touch.", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const getResponse = (query) => {
    const q = query.toLowerCase();

    if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
      return "Hey! I'm Aegis, 3SY's AI assistant. Ask me about skills, projects, CTFs, certifications, or how to contact 3SY.";
    }
    if (q.includes('who') || q.includes('3sy') || q.includes('about')) {
      return "3SY is a cybersecurity engineer and AI security researcher specializing in AI & adversarial security, ethical hacking, MERN stack development, digital forensics, and OSINT.";
    }
    if (q.includes('project') || q.includes('build')) {
      return "Key projects include: Sentinel AI (vulnerability scanner), Human Firewall (phishing detector), Cyber Playbook Lab, Network Guardian, AetherCorp AI Jailbreak CTF, and more. Check the Projects section for all 12+ repos.";
    }
    if (q.includes('cert') || q.includes('certification') || q.includes('credential')) {
      return "3SY holds: CAPT, CWSE (in progress), CSOA (in progress), CSDA from Hackviser · Ethical Hacking + CCNA 1/2/3 from Cisco · Web Dev certificate from St. Ann's College (2023).";
    }
    if (q.includes('ctf') || q.includes('challenge') || q.includes('competition')) {
      return "3SY has competed in Safaricom CTF 2025, Terminators CTF 2025, P3ffect Root CTF, and created the AetherCorp AI Jailbreak CTF lab. Multiple challenges solved across web, forensics, OSINT, and reverse engineering.";
    }
    if (q.includes('github') || q.includes('code') || q.includes('repo')) {
      return "Explore 3SY's GitHub at github.com/whalesesy — featuring 40+ repos covering AI security tools, digital forensics, OSINT, ticketing systems, and CTF labs.";
    }
    if (q.includes('blog') || q.includes('medium') || q.includes('article') || q.includes('write')) {
      return "3SY publishes security research, CTF writeups, and engineering articles at medium.com/@celebwari27. Topics include prompt injection, phishing detection, Linux security, and CTF walkthroughs.";
    }
    if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('reach')) {
      return "Reach 3SY via the Contact form on this site, on GitHub at github.com/whalesesy, on X at @whales_esy0227, or read work on medium.com/@celebwari27.";
    }
    if (q.includes('skill') || q.includes('stack') || q.includes('tech')) {
      return "3SY works with: React/Next.js, Node.js, MongoDB, Python, AI/ML security tools, Linux hardening, digital forensics, network security, OSINT, and cryptography.";
    }
    if (q.includes('phish') || q.includes('ai') || q.includes('ml') || q.includes('machine learning')) {
      return "3SY built a real-time AI phishing URL classifier and the Sentinel AI vulnerability scanner. Specializes in adversarial ML, prompt injection defense, and LLM security research.";
    }
    return "I didn't quite catch that. Try asking about 3SY's projects, certifications, CTF history, GitHub repos, blog, or how to get in contact.";
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { text: input, isBot: false };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { text: getResponse(input), isBot: true }]);
      setIsTyping(false);
    }, 1100);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 bg-cyan-500 hover:bg-cyan-400 rounded-full flex items-center justify-center text-white shadow-[0_0_25px_rgba(6,182,212,0.5)] border border-cyan-300/30 cursor-pointer"
        >
          <FaRobot size={22} />
        </motion.button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="w-80 md:w-96 border border-cyan-500/25 bg-black/95 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.2)] flex flex-col font-mono text-sm"
          >
            {/* Header */}
            <div className="flex justify-between items-center bg-cyan-950/50 px-4 py-3 border-b border-cyan-500/15">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-xs text-cyan-300 font-bold tracking-widest">AEGIS_AI · 3SY ASSISTANT</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-white cursor-pointer transition-colors">
                <FaTimes size={14} />
              </button>
            </div>

            {/* Messages */}
            <div className="p-4 h-72 overflow-y-auto space-y-3 flex flex-col">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`max-w-[85%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
                    msg.isBot
                      ? 'bg-cyan-950/30 border border-cyan-500/10 text-cyan-200 self-start'
                      : 'bg-purple-950/30 border border-purple-500/10 text-purple-200 self-end'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              {isTyping && (
                <div className="self-start text-xs text-cyan-500 italic animate-pulse px-3 py-2">
                  Aegis is processing...
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-cyan-500/10 bg-black/60 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about 3SY..."
                className="flex-grow bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-400 transition-colors"
              />
              <button
                onClick={handleSend}
                className="p-2.5 bg-cyan-500 hover:bg-cyan-400 rounded-lg text-white transition-colors cursor-pointer"
              >
                <FaPaperPlane size={11} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Chatbot;
