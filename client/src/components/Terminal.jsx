import { useState, useRef, useEffect } from 'react';

function Terminal() {
  const [history, setHistory] = useState([
    { text: 'Welcome to C0MIC Sec Terminal v1.0.0', type: 'system' },
    { text: 'Type "help" to display available security commands.', type: 'info' }
  ]);
  const [input, setInput] = useState('');
  const terminalEndRef = useRef(null);

  const commands = {
    help: 'List available shell operations',
    about: 'Display developer profile information',
    skills: 'Scan and print loaded system capabilities',
    projects: 'Query active software projects repositories',
    scan: 'Execute dynamic browser security assessment',
    clear: 'Clear terminal workspace history',
    contact: 'Print encrypted socket communication channel info'
  };

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    let response = [];

    response.push({ text: `c0mic@guest:~$ ${cmd}`, type: 'input' });

    if (trimmed === 'help') {
      response.push({ text: 'Available commands:', type: 'system' });
      Object.entries(commands).forEach(([key, desc]) => {
        response.push({ text: `  ${key.padEnd(12)} - ${desc}`, type: 'info' });
      });
    } else if (trimmed === 'about') {
      response.push({ text: 'Name: Celestine Nyoka (C0MIC)', type: 'info' });
      response.push({ text: 'Role: Cyber Security Researcher & Full-Stack Developer', type: 'info' });
      response.push({ text: 'Mission: Secure computing layers and build robust AI defensive interfaces.', type: 'info' });
    } else if (trimmed === 'skills') {
      response.push({ text: 'SYSTEM CAPABILITIES IDENTIFIED:', type: 'system' });
      response.push({ text: '  - Penetration Testing [OSCP certified]', type: 'info' });
      response.push({ text: '  - Network Security & Analysis', type: 'info' });
      response.push({ text: '  - React / Node.js full stack engineering', type: 'info' });
      response.push({ text: '  - Adversarial ML & LLM defense structures', type: 'info' });
    } else if (trimmed === 'projects') {
      response.push({ text: 'ACTIVE REPOSITORIES:', type: 'system' });
      response.push({ text: '  1. ai-pentest-suite - Autonomous LLM red team agent', type: 'info' });
      response.push({ text: '  2. ebpf-ransomware-sensor - Real-time kernel blocker', type: 'info' });
      response.push({ text: '  3. zero-knowledge-chat - End-to-end encryption client', type: 'info' });
    } else if (trimmed === 'scan') {
      response.push({ text: 'INITIALIZING COMPLIANCE ASSESSMENT SCAN...', type: 'warn' });
      response.push({ text: `Target UserAgent: ${navigator.userAgent}`, type: 'info' });
      response.push({ text: `Platform: ${navigator.platform}`, type: 'info' });
      response.push({ text: 'Analyzing active socket connections...', type: 'info' });
      response.push({ text: '[OK] No plain-text data leaks detected on active session.', type: 'system' });
      response.push({ text: '[STATUS] Compliance audit passed.', type: 'system' });
    } else if (trimmed === 'clear') {
      setHistory([]);
      return;
    } else if (trimmed === 'contact') {
      response.push({ text: 'TRANSMISSION PROTOCOL: HTTPS Secure Socket', type: 'system' });
      response.push({ text: 'Email: celestine.nyoka@example.com', type: 'info' });
      response.push({ text: 'Signal: @c0mic.sec', type: 'info' });
    } else if (trimmed !== '') {
      response.push({ text: `Command not found: "${cmd}". Type "help" for a list of operations.`, type: 'error' });
    }

    if (trimmed !== '') {
      setHistory((prev) => [...prev, ...response]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleCommand(input);
    setInput('');
  };

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  return (
    <div className="max-w-3xl mx-auto border border-cyan-500/30 rounded-xl bg-black/80 font-mono text-sm shadow-[0_0_20px_rgba(6,182,212,0.15)] overflow-hidden">
      <div className="flex justify-between items-center bg-cyan-950/40 px-4 py-2 border-b border-cyan-500/20">
        <div className="flex gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="text-xs text-cyan-400 font-semibold">SECURE_SHELL v1.0.0</span>
      </div>

      <div className="p-4 h-[350px] overflow-y-auto space-y-2 flex flex-col scrollbar-thin scrollbar-thumb-cyan-500/20">
        {history.map((log, idx) => (
          <div
            key={idx}
            className={`whitespace-pre-wrap leading-relaxed ${
              log.type === 'input'
                ? 'text-white'
                : log.type === 'system'
                ? 'text-cyan-300 font-bold'
                : log.type === 'warn'
                ? 'text-yellow-400'
                : log.type === 'error'
                ? 'text-red-400'
                : 'text-gray-400'
            }`}
          >
            {log.text}
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="flex border-t border-cyan-500/20 bg-black/60">
        <span className="pl-4 py-3 text-cyan-400 font-bold">c0mic@guest:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter shell command..."
          className="flex-grow bg-transparent px-2 py-3 text-white focus:outline-none placeholder-gray-600"
          autoFocus
        />
      </form>
    </div>
  );
}

export default Terminal;
