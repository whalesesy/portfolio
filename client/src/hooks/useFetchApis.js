import { useState, useEffect } from 'react';
import axios from 'axios';
import { projects as fallbackProjects } from '../data/projects';

// Hook to fetch github repositories for user
export function useGithubRepos(username) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRepos() {
      try {
        const res = await axios.get(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
        const formatted = res.data.map(repo => ({
          id: repo.id,
          title: repo.name,
          description: repo.description || 'No description provided.',
          tags: [repo.language].filter(Boolean),
          github: repo.html_url,
          live: repo.homepage || '#',
          difficulty: 'Medium',
          category: 'GitHub Repo'
        }));
        setRepos(formatted);
      } catch (err) {
        console.warn('GitHub API failed, falling back to local projects data.', err);
        setRepos(fallbackProjects);
      } finally {
        setLoading(false);
      }
    }
    if (username) {
      fetchRepos();
    }
  }, [username]);

  return { repos, loading };
}

// Hook to fetch Medium articles via RSS2JSON api
export function useMediumBlogs(username) {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await axios.get(`https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@${username}`);
        const formatted = res.data.items.map((item, idx) => ({
          title: item.title,
          date: new Date(item.pubDate).toLocaleDateString(),
          excerpt: item.description.replace(/<[^>]*>/g, '').slice(0, 150) + '...',
          category: item.categories[0] || 'Security Research',
          link: item.link
        }));
        setBlogs(formatted);
      } catch (err) {
        console.warn('Medium API failed, returning mock posts.', err);
        setBlogs([
          {
            title: "Exploiting Modern LLMs: Prompt Injection & Mitigation Strategies",
            date: "April 15, 2026",
            excerpt: "An in-depth analysis of adversarial system prompt injection attacks, demonstrating how to secure internal database agents against data leakage.",
            category: "AI Security"
          },
          {
            title: "eBPF-Based Detection for Cryptojacking Kernel Modules",
            date: "March 2, 2026",
            excerpt: "Using Linux Extended Berkeley Packet Filters to capture and isolate suspicious thread calls of rootkits without degrading userland application speed.",
            category: "Threat Hunting"
          }
        ]);
      } finally {
        setLoading(false);
      }
    }
    if (username) {
      fetchBlogs();
    }
  }, [username]);

  return { blogs, loading };
}
