import React, { useState } from 'react';
import FeedInput from './components/FeedInput';
import FeedList from './components/FeedList';
import AiReport from './components/AiReport';

const App = () => {
    const [feedUrl, setFeedUrl] = useState('');
    const [feedItems, setFeedItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const fetchFeed = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}&api_key=YOUR_API_KEY`);
            const data = await response.json();
            if (data.status === 'ok') {
                setFeedItems(data.items);
            } else {
                throw new Error(data.message);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app">
            <h1>RSS Feed Reader</h1>
            <FeedInput feedUrl={feedUrl} setFeedUrl={setFeedUrl} fetchFeed={fetchFeed} />
            {loading && <p>Loading...</p>}
            {error && <p className="error">{error}</p>}
            <FeedList items={feedItems} />
            <AiReport />
        </div>
    );
};

export default App;

export function init() {
  const input = document.getElementById('feedUrl');
  const generateBtn = document.getElementById('generateBtn');
  const aiReportBtn = document.getElementById('aiReportBtn');
  const output = document.getElementById('feedOutput');

  generateBtn.addEventListener('click', async () => {
    const url = input.value.trim();
    if (!url) {
      output.innerHTML = '<p class="error">Please enter a feed URL.</p>';
      return;
    }
    output.innerHTML = '<p class="loading">Loading...</p>';
    try {
      // Use a CORS proxy to avoid cross-origin issues during development
      const proxy = 'https://api.allorigins.win/raw?url=';
      const res = await fetch(proxy + encodeURIComponent(url));
      if (!res.ok) throw new Error('Network response was not ok');
      const text = await res.text();
      const parser = new DOMParser();
      const xml = parser.parseFromString(text, 'application/xml');

      const items = Array.from(xml.querySelectorAll('item, entry'));
      if (items.length === 0) {
        output.innerHTML = '<p>No items found in the feed.</p>';
        return;
      }

      output.innerHTML = items.map(i => {
        const title = (i.querySelector('title') || {}).textContent || 'No title';
        const descNode = i.querySelector('description, summary, content') || {};
        const desc = descNode.textContent ? sanitize(descNode.textContent) : '';
        return `<article class="feed-item"><h3>${escapeHtml(title)}</h3><p>${desc}</p></article>`;
      }).join('');
    } catch (err) {
      output.innerHTML = `<p class="error">Fetch error: ${escapeHtml(err.message)}</p>`;
    }
  });

  // AI Report button placeholder - present but not implemented
  aiReportBtn.addEventListener('click', () => {
    alert('AI Report feature not implemented yet.');
  });
}

function sanitize(str) {
  // Very small sanitizer for display (strip scripts)
  return str.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '');
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}