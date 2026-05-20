import { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../utils/constants';

function Dashboard() {
  const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [metrics, setMetrics] = useState(null);
  const [messages, setMessages] = useState([]);
  
  // Form states
  const [newProject, setNewProject] = useState({ title: '', category: '', tags: '', github: '', live: '', difficulty: 'Medium', description: '' });
  const [newBlog, setNewBlog] = useState({ title: '', category: 'Threat Hunting', readTime: '5 mins', excerpt: '', content: '' });
  const [newCert, setNewCert] = useState({ title: '', issuer: '', date: '', credentialId: '', link: '', badge: '', description: '' });

  const [status, setStatus] = useState({ success: null, error: null, loading: false });

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setStatus({ success: null, error: null, loading: true });
    try {
      const res = await axios.post(`${API_URL}/admin/login`, loginData);
      localStorage.setItem('adminToken', res.data.token);
      setToken(res.data.token);
      setStatus({ success: 'Login successful', error: null, loading: false });
    } catch (err) {
      console.error(err);
      setStatus({ success: null, error: err.response?.data?.message || 'Login failed', loading: false });
    }
  };

  // Fetch Dashboard Metrics & Message list
  const fetchDashboardData = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      const metricsRes = await axios.get(`${API_URL}/admin/metrics`, config);
      setMetrics(metricsRes.data);

      const msgsRes = await axios.get(`${API_URL}/contact`, config);
      setMessages(msgsRes.data);
    } catch (err) {
      console.error('Error fetching admin details:', err);
    }
  };

  useEffect(() => {
    if (token) {
      fetchDashboardData();
    }
  }, [token]);

  // Handle Project Creation
  const handleCreateProject = async (e) => {
    e.preventDefault();
    setStatus({ success: null, error: null, loading: true });
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const tagsArray = newProject.tags.split(',').map(tag => tag.trim());
      await axios.post(`${API_URL}/projects`, { ...newProject, tags: tagsArray }, config);
      setStatus({ success: 'Project created successfully!', error: null, loading: false });
      setNewProject({ title: '', category: '', tags: '', github: '', live: '', difficulty: 'Medium', description: '' });
      fetchDashboardData();
    } catch (err) {
      setStatus({ success: null, error: err.response?.data?.message || 'Failed to create project', loading: false });
    }
  };

  // Handle Blog Creation
  const handleCreateBlog = async (e) => {
    e.preventDefault();
    setStatus({ success: null, error: null, loading: true });
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post(`${API_URL}/blogs`, newBlog, config);
      setStatus({ success: 'Blog post published!', error: null, loading: false });
      setNewBlog({ title: '', category: 'Threat Hunting', readTime: '5 mins', excerpt: '', content: '' });
      fetchDashboardData();
    } catch (err) {
      setStatus({ success: null, error: err.response?.data?.message || 'Failed to publish blog', loading: false });
    }
  };

  // Handle Certification Creation
  const handleCreateCert = async (e) => {
    e.preventDefault();
    setStatus({ success: null, error: null, loading: true });
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post(`${API_URL}/certifications`, newCert, config);
      setStatus({ success: 'Certification added successfully!', error: null, loading: false });
      setNewCert({ title: '', issuer: '', date: '', credentialId: '', link: '', badge: '', description: '' });
      fetchDashboardData();
    } catch (err) {
      setStatus({ success: null, error: err.response?.data?.message || 'Failed to add certification', loading: false });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setToken('');
    setMetrics(null);
  };

  if (!token) {
    return (
      <div className="min-h-screen pt-32 px-6 flex items-center justify-center bg-[#050816]">
        <div className="w-full max-w-md bg-black/60 border border-cyan-500/20 p-8 rounded-2xl backdrop-blur-md">
          <h2 className="text-2xl font-mono font-bold text-cyan-400 mb-6 text-center">&gt; Admin Login</h2>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-mono text-cyan-300 mb-2">Username</label>
              <input
                type="text"
                required
                value={loginData.username}
                onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:border-cyan-400 focus:outline-none font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-cyan-300 mb-2">Password</label>
              <input
                type="password"
                required
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:border-cyan-400 focus:outline-none font-mono"
              />
            </div>
            {status.error && (
              <div className="text-xs text-red-400 font-mono bg-red-950/20 p-3 rounded">{status.error}</div>
            )}
            <button
              type="submit"
              disabled={status.loading}
              className="w-full py-3 bg-cyan-500 text-white font-mono text-sm uppercase rounded-lg hover:bg-cyan-600 transition"
            >
              {status.loading ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 max-w-7xl mx-auto bg-[#050816]">
      <div className="flex justify-between items-center mb-8 border-b border-cyan-500/20 pb-4">
        <h1 className="text-3xl font-bold font-mono text-cyan-400">&gt; Command Center</h1>
        <button onClick={handleLogout} className="px-4 py-2 border border-red-500/40 text-red-400 rounded-lg text-sm hover:bg-red-500/10 font-mono">
          Terminate Session
        </button>
      </div>

      {metrics && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="border border-white/5 bg-black/30 p-5 rounded-xl text-center">
            <div className="text-gray-500 text-xs font-mono uppercase mb-2">Visitor Hits</div>
            <div className="text-3xl font-bold text-cyan-400 font-mono">{metrics.totalHits}</div>
          </div>
          <div className="border border-white/5 bg-black/30 p-5 rounded-xl text-center">
            <div className="text-gray-500 text-xs font-mono uppercase mb-2">Unique IPs</div>
            <div className="text-3xl font-bold text-cyan-400 font-mono">{metrics.uniqueVisitors}</div>
          </div>
          <div className="border border-white/5 bg-black/30 p-5 rounded-xl text-center">
            <div className="text-gray-500 text-xs font-mono uppercase mb-2">Contact Messages</div>
            <div className="text-3xl font-bold text-cyan-400 font-mono">{metrics.totalMessages}</div>
          </div>
          <div className="border border-white/5 bg-black/30 p-5 rounded-xl text-center">
            <div className="text-gray-500 text-xs font-mono uppercase mb-2">Projects Count</div>
            <div className="text-3xl font-bold text-cyan-400 font-mono">{metrics.totalProjects}</div>
          </div>
        </div>
      )}

      {status.success && (
        <div className="mb-6 text-sm text-green-400 font-mono bg-green-950/20 border border-green-500/30 p-4 rounded-lg">
          [OK] {status.success}
        </div>
      )}

      {status.error && (
        <div className="mb-6 text-sm text-red-400 font-mono bg-red-950/20 border border-red-500/30 p-4 rounded-lg">
          [ERROR] {status.error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Manage & Add Items */}
        <div className="space-y-12">
          {/* Add Project Form */}
          <div className="border border-white/5 bg-black/20 p-6 rounded-xl">
            <h2 className="text-lg font-bold font-mono text-white mb-4 border-b border-cyan-500/20 pb-2">Add Portfolio Project</h2>
            <form onSubmit={handleCreateProject} className="space-y-4 font-mono text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Title</label>
                  <input type="text" required value={newProject.title} onChange={(e) => setNewProject({ ...newProject, title: e.target.value })} className="w-full bg-black/50 border border-white/10 rounded p-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Category</label>
                  <input type="text" required placeholder="e.g. AI Security" value={newProject.category} onChange={(e) => setNewProject({ ...newProject, category: e.target.value })} className="w-full bg-black/50 border border-white/10 rounded p-2 text-white" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Tags (comma separated)</label>
                  <input type="text" placeholder="React, Node, PyTorch" value={newProject.tags} onChange={(e) => setNewProject({ ...newProject, tags: e.target.value })} className="w-full bg-black/50 border border-white/10 rounded p-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Difficulty</label>
                  <select value={newProject.difficulty} onChange={(e) => setNewProject({ ...newProject, difficulty: e.target.value })} className="w-full bg-black/50 border border-white/10 rounded p-2 text-white">
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">GitHub URL</label>
                  <input type="text" value={newProject.github} onChange={(e) => setNewProject({ ...newProject, github: e.target.value })} className="w-full bg-black/50 border border-white/10 rounded p-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Live URL</label>
                  <input type="text" value={newProject.live} onChange={(e) => setNewProject({ ...newProject, live: e.target.value })} className="w-full bg-black/50 border border-white/10 rounded p-2 text-white" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Description</label>
                <textarea rows="3" required value={newProject.description} onChange={(e) => setNewProject({ ...newProject, description: e.target.value })} className="w-full bg-black/50 border border-white/10 rounded p-2 text-white" />
              </div>
              <button type="submit" className="w-full py-2 bg-cyan-500 hover:bg-cyan-600 rounded text-white font-mono uppercase">Deploy Project Data</button>
            </form>
          </div>

          {/* Add Blog Form */}
          <div className="border border-white/5 bg-black/20 p-6 rounded-xl">
            <h2 className="text-lg font-bold font-mono text-white mb-4 border-b border-cyan-500/20 pb-2">Add Blog Post</h2>
            <form onSubmit={handleCreateBlog} className="space-y-4 font-mono text-sm">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs text-gray-400 mb-1">Title</label>
                  <input type="text" required value={newBlog.title} onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })} className="w-full bg-black/50 border border-white/10 rounded p-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Read Time</label>
                  <input type="text" placeholder="5 mins" value={newBlog.readTime} onChange={(e) => setNewBlog({ ...newBlog, readTime: e.target.value })} className="w-full bg-black/50 border border-white/10 rounded p-2 text-white" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Excerpt</label>
                <input type="text" required value={newBlog.excerpt} onChange={(e) => setNewBlog({ ...newBlog, excerpt: e.target.value })} className="w-full bg-black/50 border border-white/10 rounded p-2 text-white" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Content</label>
                <textarea rows="4" required value={newBlog.content} onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })} className="w-full bg-black/50 border border-white/10 rounded p-2 text-white" />
              </div>
              <button type="submit" className="w-full py-2 bg-cyan-500 hover:bg-cyan-600 rounded text-white font-mono uppercase">Publish Post</button>
            </form>
          </div>
        </div>

        {/* Analytics Logs & Contact Submissions */}
        <div className="space-y-12">
          {/* Visitor Traffic log */}
          {metrics && (
            <div className="border border-white/5 bg-black/20 p-6 rounded-xl">
              <h2 className="text-lg font-bold font-mono text-white mb-4 border-b border-cyan-500/20 pb-2">Real-Time Traffic Logs</h2>
              <div className="max-h-60 overflow-y-auto space-y-2 font-mono text-xs">
                {metrics.recentActivity.map((log, idx) => (
                  <div key={idx} className="border-b border-white/5 pb-2 text-gray-400">
                    <span className="text-cyan-400 font-bold">[{log.method}]</span> {log.path} <br />
                    <span className="text-[10px] text-gray-600">IP: {log.ip} | UserAgent: {log.userAgent.slice(0, 30)}...</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contact Messages */}
          <div className="border border-white/5 bg-black/20 p-6 rounded-xl">
            <h2 className="text-lg font-bold font-mono text-white mb-4 border-b border-cyan-500/20 pb-2">Intercepted Messages</h2>
            <div className="max-h-64 overflow-y-auto space-y-4">
              {messages.map((msg) => (
                <div key={msg._id} className="border border-white/10 bg-black/50 p-4 rounded font-mono text-xs">
                  <div className="flex justify-between items-center text-cyan-400 font-bold mb-1">
                    <span>Sender: {msg.name}</span>
                    <span className="text-[10px] text-gray-500">{new Date(msg.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="text-purple-300 font-semibold mb-2">Email: {msg.email}</div>
                  <p className="text-gray-300 whitespace-pre-wrap">{msg.message}</p>
                </div>
              ))}
              {messages.length === 0 && (
                <div className="text-center text-gray-600 py-6 font-mono">No incoming transmissions captured.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
