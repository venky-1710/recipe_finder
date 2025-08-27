import { useState } from 'react';
import { PlayIcon, XMarkIcon } from '@heroicons/react/24/outline';

function YouTubePlayer({ videoUrl, title }) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (!videoUrl) return null;

  // Extract video ID from YouTube URL
  const getVideoId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const videoId = getVideoId(videoUrl);

  if (!videoId) {
    return (
      <div className="video-section">
        <h3>Video Tutorial</h3>
        <a 
          href={videoUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="video-link external"
        >
          <PlayIcon className="video-icon" />
          Watch on YouTube
        </a>
      </div>
    );
  }

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handleClose = () => {
    setIsPlaying(false);
  };

  return (
    <div className="video-section">
      <h3>Video Tutorial</h3>
      
      {!isPlaying ? (
        <div className="video-preview" onClick={handlePlay}>
          <img 
            src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
            alt={`${title} video thumbnail`}
            className="video-thumbnail"
            onError={(e) => {
              e.target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
            }}
          />
          <div className="video-play-overlay">
            <div className="play-button">
              <PlayIcon className="play-icon" />
            </div>
            <p className="video-title">Watch cooking tutorial</p>
          </div>
        </div>
      ) : (
        <div className="video-player-container">
          <div className="video-player-header">
            <h4>Cooking Tutorial</h4>
            <button onClick={handleClose} className="video-close-btn">
              <XMarkIcon className="close-icon" />
            </button>
          </div>
          <div className="video-embed">
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
              title={`${title} cooking tutorial`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="youtube-iframe"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}

export default YouTubePlayer;