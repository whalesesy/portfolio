import { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { API_URL } from '../utils/constants';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ success: null, error: null, loading: false });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ success: null, error: null, loading: true });

    try {
      await axios.post(`${API_URL}/contact`, formData);
      setStatus({ success: 'Message sent successfully. I will get back to you shortly!', error: null, loading: false });
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error(err);
      setStatus({
        success: null,
        error: err.response?.data?.message || 'Failed to send message. Please try again.',
        loading: false
      });
    }
  };

  return (
    <section id="contact" className="py-20 px-6 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold text-cyan-400 font-mono mb-2">
          &gt; Contact Secure-Line
        </h2>
        <p className="text-gray-400">Establish a secure socket connection and send a message</p>
      </motion.div>

      <div className="max-w-2xl mx-auto bg-black/40 border border-white/10 rounded-xl p-8 backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-mono text-cyan-400 mb-2 uppercase">sender_name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Agent Smith"
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-cyan-400 mb-2 uppercase">sender_email</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. smith@matrix.com"
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-cyan-400 mb-2 uppercase">encrypted_message</label>
            <textarea
              name="message"
              required
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder="Type your message here..."
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors font-mono"
            />
          </div>

          {status.success && (
            <div className="text-sm text-green-400 font-mono bg-green-950/20 border border-green-500/30 p-4 rounded-lg">
              [SUCCESS] {status.success}
            </div>
          )}

          {status.error && (
            <div className="text-sm text-red-400 font-mono bg-red-950/20 border border-red-500/30 p-4 rounded-lg">
              [ERROR] {status.error}
            </div>
          )}

          <button
            type="submit"
            disabled={status.loading}
            className="w-full py-3 bg-cyan-500 hover:bg-cyan-600 active:scale-[0.98] transition-all text-white font-mono text-sm uppercase rounded-lg tracking-wider"
          >
            {status.loading ? 'Establishing connection...' : 'Transmit Data'}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
