import { useState, useRef, useEffect, useCallback } from 'react';

export default function MusicPlayer({ visible }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return mins + ':' + (secs < 10 ? '0' : '') + secs;
  };

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  }, [isPlaying]);

  const seekMusic = useCallback((e) => {
    const audio = audioRef.current;
    if (!audio) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * audio.duration;
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <>
      <audio ref={audioRef} preload="auto">
        <source src="/Asset/The Lantis - Bunga Maaf (Visualizer).mp3" type="audio/mpeg" />
      </audio>
      <div className={`music-player${visible ? ' visible' : ''}${isPlaying ? ' playing' : ''}`}>
        <div className="album-art">
          <img
            src="/Asset/WhatsApp Image 2026-06-12 at 22.13.37.jpeg"
            alt="Album Art"
          />
        </div>
        <div className="music-info">
          <div className="music-title">Bunga Maaf</div>
          <div className="music-artist">The Lantis</div>
          <div className="music-progress" onClick={seekMusic}>
            <div className="music-progress-bar" style={{ width: progress + '%' }}></div>
          </div>
          <div className="music-time">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
        <button className="music-btn" onClick={toggleMusic} aria-label="Play or Pause Music">
          {isPlaying ? '⏸' : '▶'}
        </button>
      </div>
    </>
  );
}
