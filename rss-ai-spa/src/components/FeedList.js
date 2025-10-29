import React from 'react';

const FeedList = ({ feeds }) => {
    return (
        <div className="feed-list">
            {feeds.length === 0 ? (
                <p>No feeds available. Please enter a valid RSS Feed URL.</p>
            ) : (
                feeds.map((feed, index) => (
                    <div key={index} className="feed-item">
                        <h3 className="feed-title">{feed.title}</h3>
                        <p className="feed-summary">{feed.summary}</p>
                        <a href={feed.link} target="_blank" rel="noopener noreferrer" className="feed-link">Read more</a>
                    </div>
                ))
            )}
        </div>
    );
};

export default FeedList;