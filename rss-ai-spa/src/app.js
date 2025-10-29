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