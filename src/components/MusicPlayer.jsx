import { useEffect, useState } from 'react';
import { getSong } from './song';

const fmt = (s) => {
  if (!Number.isFinite(s)) return '0:00';
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
};

// Small glass music bar: play / pause, a seek slider and the time.
// It controls the shared song (see song.js), which may already be playing from the click that opened the page.
const MusicPlayer = ({ src, title = 'Our song', className = '' }) => {
  const audio = getSong(src); // the same shared element on every render
  const [playing, setPlaying] = useState(!audio.paused);
  const [time, setTime] = useState(audio.currentTime);
  const [duration, setDuration] = useState(audio.duration || 0);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const on = {
      play: () => setPlaying(true),
      pause: () => setPlaying(false),
      timeupdate: () => setTime(audio.currentTime),
      loadedmetadata: () => { setDuration(audio.duration); setMissing(false); },
      error: () => setMissing(true)
    };
    Object.entries(on).forEach(([e, fn]) => audio.addEventListener(e, fn));
    if (audio.error) setMissing(true);
    return () => Object.entries(on).forEach(([e, fn]) => audio.removeEventListener(e, fn));
  }, [audio]);

  const toggle = () => {
    if (missing) return;
    if (audio.paused) audio.play().catch(() => setMissing(true));
    else audio.pause();
  };

  const seek = (e) => {
    audio.currentTime = Number(e.target.value);
    setTime(audio.currentTime);
  };

  const progress = duration ? (time / duration) * 100 : 0;

  return (
    <div className={`music ${className}`} role="group" aria-label="Music player">
      <button
        className="music-btn"
        onClick={toggle}
        disabled={missing}
        aria-label={playing ? 'Pause' : 'Play'}
      >
        {playing ? (
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.2-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>
        )}
      </button>

      <div className="music-body">
        <span className="music-title">
          {missing ? 'Song not found in public/music/' : title}
          {playing && <span className="music-eq" aria-hidden="true"><i /><i /><i /></span>}
        </span>
        <div className="music-seek">
          <span className="music-time">{fmt(time)}</span>
          <input
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={time}
            onChange={seek}
            disabled={missing || !duration}
            aria-label="Seek"
            style={{ '--p': `${progress}%` }}
          />
          <span className="music-time">{fmt(duration)}</span>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
