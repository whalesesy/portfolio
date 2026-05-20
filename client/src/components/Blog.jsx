import { motion } from 'framer-motion';
import { useMediumBlogs } from '../hooks/useFetchApis';
import Loader from './Loader';
import { FaExternalLinkAlt } from 'react-icons/fa';

function Blog() {
  const { blogs, loading } = useMediumBlogs('celebwari27');

  const fallbackPosts = [
    {
      title: "Exploiting LLMs: Prompt Injection Attacks & Defense Strategies",
      date: "2026",
      excerpt: "A deep dive into adversarial prompt injection techniques targeting LLM guardrails, with practical mitigations for production AI systems.",
      category: "AI Security",
      link: "https://medium.com/@celebwari27"
    },
    {
      title: "Building a Human Firewall: AI-Powered Phishing URL Detection",
      date: "2025",
      excerpt: "How I built a real-time phishing URL classifier using machine learning models trained on live threat intelligence datasets.",
      category: "Security Tools",
      link: "https://medium.com/@celebwari27"
    },
    {
      title: "Safaricom CTF 2025 — My Writeups & Key Lessons",
      date: "2025",
      excerpt: "Detailed walkthrough of the web exploitation, OSINT, and network security challenges I solved at the Safaricom 2025 CTF competition.",
      category: "CTF Writeups",
      link: "https://medium.com/@celebwari27"
    }
  ];

  const displayPosts = (blogs && blogs.length > 0) ? blogs.slice(0, 3) : fallbackPosts;

  return (
    <section id="blog" className="py-20 px-6 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold text-cyan-400 font-mono mb-2">
          &gt; Security Research Blog
        </h2>
        <p className="text-gray-400">
          CTF writeups, threat research, and security engineering articles on{' '}
          <a
            href="https://medium.com/@celebwari27"
            target="_blank"
            rel="noreferrer"
            className="text-cyan-400 hover:underline"
          >
            medium.com/@celebwari27
          </a>
        </p>
      </motion.div>

      {loading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayPosts.map((post, idx) => (
            <motion.a
              key={idx}
              href={post.link || 'https://medium.com/@celebwari27'}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-black/30 border border-white/5 p-6 rounded-xl hover:border-cyan-500/30 transition-all duration-300 group flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="flex justify-between items-center text-xs font-mono mb-4">
                  <span className="text-cyan-400 bg-cyan-950/30 border border-cyan-500/20 px-2 py-0.5 rounded">
                    {post.category}
                  </span>
                  <span className="text-gray-600">{post.date}</span>
                </div>
                <h3 className="font-bold text-white text-base mb-3 group-hover:text-cyan-300 transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1 text-xs font-mono text-cyan-500 group-hover:gap-2 transition-all">
                <FaExternalLinkAlt size={10} />
                Read on Medium
              </div>
            </motion.a>
          ))}
        </div>
      )}

      <div className="text-center mt-10">
        <a
          href="https://medium.com/@celebwari27"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 border border-cyan-500/30 rounded-xl text-sm font-mono text-cyan-400 hover:bg-cyan-500/10 transition-all"
        >
          View All Articles on Medium →
        </a>
      </div>
    </section>
  );
}

export default Blog;
