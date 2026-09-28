import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const MemoryPhoto = ({ memory, layout = 'full', onClick, className = '' }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const fallbackContent = {
    full: 'MEMORY SLOT',
    book: 'PLACE A MEMORY HERE',
    survival: 'SURVIVAL ARCHIVE',
    polaroid: 'MEMORY',
    moment: 'MOMENT'
  };

  const fallbackHint = {
    full: 'ADD PHOTO',
    book: 'ADD PHOTOGRAPH',
    survival: 'PHOTO REQUIRED',
    polaroid: 'TAP TO ADD',
    moment: 'ADD IMAGE'
  };

  if (imageError || !memory.image) {
    return (
      <div className={`img-fallback memory-fallback memory-fallback-${layout} ${className}`} onClick={onClick}>
        <div className="img-fallback-icon">📷</div>
        <div className="img-fallback-text">{fallbackContent[layout] || fallbackContent.full}</div>
        <div className="img-fallback-hint">{fallbackHint[layout] || fallbackHint.full}</div>
        {memory.caption && <div className="img-fallback-caption" style={{ marginTop: '12px', fontStyle: 'italic', fontSize: '0.9rem', opacity: 0.7 }}>{memory.caption}</div>}
      </div>
    );
  }

  const imageStyles = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    opacity: imageLoaded ? 1 : 0,
    transition: 'opacity 0.5s ease'
  };

  const containerStyles = {
    position: 'relative',
    overflow: 'hidden'
  };

  switch (layout) {
    case 'full':
      return (
        <motion.div
          className={`memory-photo-full ${className}`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClick}
          style={{ cursor: onClick ? 'pointer' : 'default' }}
        >
          <div style={containerStyles} className="memory-frame-full">
            <img
              src={memory.image}
              alt={memory.caption || 'Memory'}
              style={imageStyles}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
            {!imageLoaded && (
              <div className="loading-placeholder" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-tertiary)', color: 'var(--text-muted)' }}>
                Loading...
              </div>
            )}
          </div>
          {memory.caption && (
            <motion.p
              className="memory-caption-full"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              {memory.caption}
            </motion.p>
          )}
          {(memory.location || memory.date) && (
            <motion.div
              className="memory-meta-full"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              {memory.location && <span className="memory-location">📍 {memory.location}</span>}
              {memory.date && <span className="memory-date">📅 {memory.date}</span>}
            </motion.div>
          )}
        </motion.div>
      );

    case 'spread':
      return (
        <motion.div
          className={`memory-photo-spread ${className}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div style={containerStyles} className="memory-frame-spread" onClick={onClick}>
            <img
              src={memory.image}
              alt={memory.caption || 'Memory'}
              style={imageStyles}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
            {!imageLoaded && (
              <div className="loading-placeholder" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-tertiary)', color: 'var(--text-muted)' }}>
                Loading...
              </div>
            )}
          </div>
          {memory.caption && (
            <motion.p
              className="memory-caption-spread"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              {memory.caption}
            </motion.p>
          )}
        </motion.div>
      );

    case 'polaroid':
      const rotation = memory.rotation || 0;
      return (
        <motion.div
          className={`memory-polaroid ${className}`}
          initial={{ opacity: 0, scale: 0.9, rotate: rotation }}
          animate={{ opacity: 1, scale: 1, rotate: rotation }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ transform: `rotate(${rotation}deg)`, cursor: onClick ? 'pointer' : 'default' }}
          onClick={onClick}
          whileHover={{ scale: 1.05, rotate: 0, zIndex: 100, transition: { duration: 0.2 } }}
        >
          <div style={containerStyles} className="polaroid-frame">
            <img
              src={memory.image}
              alt={memory.caption || 'Memory'}
              style={imageStyles}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              className="polaroid-image"
            />
            {!imageLoaded && (
              <div className="loading-placeholder" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-tertiary)', color: 'var(--text-muted)' }}>
                Loading...
              </div>
            )}
            {memory.caption && (
              <div className="polaroid-caption-area">
                <p className="polaroid-caption">{memory.caption}</p>
              </div>
            )}
          </div>
        </motion.div>
      );

    case 'moment':
      return (
        <motion.div
          className={`memory-moment ${className}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="moment-number">{memory.number}</div>
          <div style={containerStyles} className="moment-frame" onClick={onClick}>
            <img
              src={memory.image}
              alt={memory.caption || `Moment ${memory.number}`}
              style={imageStyles}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
            {!imageLoaded && (
              <div className="loading-placeholder" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-tertiary)', color: 'var(--text-muted)' }}>
                Loading...
              </div>
            )}
          </div>
          {memory.caption && (
            <motion.p
              className="moment-caption"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              {memory.caption}
            </motion.p>
          )}
          {(memory.location || memory.date) && (
            <motion.div
              className="moment-meta"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              {memory.location && <span>📍 {memory.location}</span>}
              {memory.date && <span>📅 {memory.date}</span>}
            </motion.div>
          )}
        </motion.div>
      );

    default:
      return null;
  }
};

export default MemoryPhoto;