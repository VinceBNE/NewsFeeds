import React, { useState } from 'react';

const FeedInput = ({ onFetchFeed, onGenerateReport }) => {
    const [url, setUrl] = useState('');

    const handleInputChange = (event) => {
        setUrl(event.target.value);
    };

    const handleFetchFeed = () => {
        if (url) {
            onFetchFeed(url);
        } else {
            alert('Please enter a valid RSS Feed URL.');
        }
    };

    const handleGenerateReport = () => {
        if (url) {
            onGenerateReport(url);
        } else {
            alert('Please enter a valid RSS Feed URL.');
        }
    };

    return (
        <div className="feed-input">
            <input
                type="text"
                value={url}
                onChange={handleInputChange}
                placeholder="Enter RSS Feed URL"
                className="url-input"
            />
            <button onClick={handleFetchFeed} className="fetch-button">Generate Feed</button>
            <button onClick={handleGenerateReport} className="report-button">AI Report</button>
        </div>
    );
};

export default FeedInput;