import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const PlaceMemory = ({ place, onClick, className = '' }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  if (imageError || !place.image) {
    return (
      <div className={`img-fallback place-fallback ${className}`} onClick={onClick} style={{ aspectRatio: '4/3', minHeight: '250px' }}>
        <div className="img-fallback-icon">🗺️</div>
        <div className="img-fallback-text">PLACE MEMORY</div>
        <div className="img-fallback-hint">ADD PHOTOGRAPH</div>
        {place.caption && <div className="img-fallback-caption" style={{ marginTop: '12px', fontStyle: 'italic', fontSize: '0.9rem', opacity: 0.7, maxWidth: '80%', textAlign: 'center' }}>{place.caption}</div>}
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

  return (
    <motion.div
      className={`place-memory ${className}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <div className="place-image-wrapper" style={{ position: 'relative', overflow: 'hidden', borderRadius: '4px' }}>
        <img
          src={place.image}
          alt={place.name || 'Place memory'}
          style={imageStyles}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          className="place-image"
        />
        {!imageLoaded && (
          <div className="loading-placeholder" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-tertiary)', color: 'var(--text-muted)' }}>
            Loading...
          </div>
        )}

        <motion.div
          className="place-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, transparent 50%, rgba(10, 5, 5, 0.85) 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: '16px'
          }}
        >
          <motion.div
            className="place-label"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--accent-gold)',
              marginBottom: '4px'
            }}
          >
            A PLACE WORTH REMEMBERING
          </motion.div>
          <motion.h3
            className="place-name"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
              fontWeight: 400,
              color: 'var(--text-primary)',
              marginBottom: '4px'
            }}
          >
            {place.name}
          </motion.h3>
          <motion.div
            className="place-date"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)'
            }}
          >
            {place.date}
          </motion.div>
        </motion.div>
      </div>

      {place.caption && (
        <motion.p
          className="place-caption"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.4 }}
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '0.95rem',
            fontStyle: 'italic',
            color: 'var(--text-secondary)',
            lineHeight: 1.6,
            marginTop: '12px',
            textAlign: 'center',
            maxWidth: '400px',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}
        >
          {place.caption}
        </motion.p>
      )}
    </motion.div>
  );
};

export default PlaceMemory;