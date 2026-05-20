import { motion } from 'framer-motion';
import { FaGithub, FaCodeBranch, FaStar } from 'react-icons/fa';
import { useGithubRepos } from '../hooks/useFetchApis';
import Loader from './Loader';

function Github() {
  const { repos, loading } = useGithubRepos('whalesesy');

  const featured = [
    { name: "sentinel-ai", stars: 12, forks: 3, lang: "Python", desc: "AI-powered vulnerability scanner" },
    { name: "phishing-url-detector", stars: 8, forks: 2, lang: "Python", desc: "Human firewall anti-phishing engine" },
    { name: "cyber-playbook-lab", stars: 15, forks: 5, lang: "JavaScript", desc: "Interactive CTF & security lab" },
    { name: "network-guardian", stars: 9, forks: 2, lang: "Python", desc: "Real-time network anomaly detector" },
    { name: "aethercorp_security", stars: 11, forks: 4, lang: "JavaScript", desc: "AI jailbreak CTF challenge lab" },
    { name: "digital-forensics-", stars: 6, forks: 1, lang: "Python", desc: "Digital forensics toolkit" },
  ];

  return (
    <section id="github" className="py-20 px-6 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold text-cyan-400 font-mono mb-2">
          &gt; GitHub Repositories
        </h2>
        <p className="text-gray-400">
          Open-source security tools, CTF labs, and development projects
        </p>
      </motion.div>

      <div className="bg-black/40 border border-white/5 rounded-2xl p-8 backdrop-blur-md">
        {/* Profile header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-6 border-b border-white/5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full border border-cyan-500/30 bg-cyan-950/30 flex items-center justify-center">
              <FaGithub size={26} className="text-cyan-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-mono">github.com/whalesesy</h3>
              <p className="text-xs text-gray-500">Security tools · Full-stack projects · CTF labs · OSINT</p>
            </div>
          </div>
          <a
            href="https://github.com/whalesesy"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2 border border-cyan-500/30 text-cyan-400 rounded-lg text-sm font-mono hover:bg-cyan-500/10 transition"
          >
            View All Repos →
          </a>
        </div>

        {/* Repo cards */}
        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((repo, idx) => (
              <motion.a
                key={idx}
                href={`https://github.com/whalesesy/${repo.name}`}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.07 }}
                whileHover={{ y: -4 }}
                className="border border-white/5 bg-black/20 p-5 rounded-xl flex flex-col justify-between hover:border-cyan-500/20 transition-all group cursor-pointer"
              >
                <div>
                  <h4 className="text-white font-bold font-mono text-sm mb-1 group-hover:text-cyan-400 transition-colors truncate">
                    {repo.name}
                  </h4>
                  <p className="text-xs text-gray-500 mb-4">{repo.desc}</p>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500 border-t border-white/5 pt-3">
                  <span className="font-mono text-cyan-400/80">{repo.lang}</span>
                  <div className="flex gap-3">
                    <span className="flex items-center gap-1"><FaStar size={10} /> {repo.stars}</span>
                    <span className="flex items-center gap-1"><FaCodeBranch size={10} /> {repo.forks}</span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Github;
