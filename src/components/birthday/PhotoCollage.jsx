import { motion, AnimatePresence } from 'framer-motion';
import { useState, useCallback, useRef, useEffect } from 'react';
import MemoryPhoto from './MemoryPhoto';

const PhotoCollage = ({ memories, className = '', maxVisible = 8 }) => {
  const [broughtForward, setBroughtForward] = useState(null);
  const [positions, setPositions] = useState({});
  const containerRef = useRef(null);

  // Initialize random positions for polaroids
  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const containerRect = container.getBoundingClientRect();
    const maxWidth = containerRect.width || 300;
    const maxHeight = containerRect.height || 400;

    const newPositions = {};
    memories.slice(0, maxVisible).forEach((memory, index) => {
      const angle = (Math.random() - 0.5) * 30; // -15 to 15 degrees
      const x = (Math.random() - 0.5) * (maxWidth * 0.3);
      const y = (Math.random() - 0.5) * (maxHeight * 0.2);
      newPositions[memory.id] = { x, y, rotation: angle, zIndex: index + 1 };
    });
    setPositions(newPositions);
  }, [memories, maxVisible]);

  const handleClick = useCallback((memoryId) => {
    setBroughtForward(prev => prev === memoryId ? null : memoryId);
    // Update z-index for clicked polaroid
    setPositions(prev => ({
      ...prev,
      [memoryId]: {
        ...prev[memoryId],
        zIndex: Math.max(0, ...Object.values(prev).map(p => p.zIndex || 0)) + 1
      }
    }));
  }, []);

  const getPolaroidStyle = (memory) => {
    const pos = positions[memory.id] || { x: 0, y: 0, rotation: 0, zIndex: 1 };
    const isForward = broughtForward === memory.id;

    return {
      position: 'absolute',
      left: '50%',
      top: '50%',
      width: '62%',
      height: '70%',
      transform: `translate(-50%, -50%) translate(${pos.x}px, ${pos.y}px) rotate(${pos.rotation}deg)`,
      zIndex: isForward ? 20 : pos.zIndex,
      transition: isForward ? 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), z-index 0s' : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      cursor: 'pointer'
    };
  };

  return (
    <motion.div
      className={`photo-collage ${className}`}
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '350px',
        aspectRatio: '3/4',
        margin: '0 auto',
        minHeight: '300px'
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <AnimatePresence mode="popLayout">
        {memories.slice(0, maxVisible).map((memory, index) => (
          <motion.div
            key={memory.id}
            style={getPolaroidStyle(memory)}
            role="button"
            tabIndex={0}
            aria-label={`Bring ${memory.caption || 'memory photo'} to the front`}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                handleClick(memory.id);
              }
            }}
            whileHover={{
              scale: broughtForward === memory.id ? 1.05 : 1.02,
              rotate: 0,
              zIndex: 20,
              boxShadow: '0 20px 50px rgba(42, 37, 32, 0.3)',
              transition: { duration: 0.2 }
            }}
            animate={{
              scale: broughtForward === memory.id ? 1.15 : 1,
              rotate: broughtForward === memory.id ? 0 : positions[memory.id]?.rotation || 0,
              zIndex: broughtForward === memory.id ? 20 : positions[memory.id]?.zIndex || 1,
              boxShadow: broughtForward === memory.id
                ? '0 30px 60px rgba(42, 37, 32, 0.4)'
                : '0 10px 30px rgba(42, 37, 32, 0.2)'
            }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <MemoryPhoto
              memory={memory}
              layout="polaroid"
              onClick={() => handleClick(memory.id)}
            />
          </motion.div>
        ))}
      </AnimatePresence>

      {broughtForward && (
        <motion.div
          className="collage-close-hint"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            position: 'absolute',
            bottom: '-40px',
            left: '50%',
            transform: 'translateX(-50%)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            whiteSpace: 'nowrap'
          }}
        >
          Click anywhere to close
        </motion.div>
      )}

      <motion.div
        className="collage-counter"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        style={{
          position: 'absolute',
          top: '-35px',
          right: 0,
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          color: 'var(--text-muted)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}
      >
        <span>{memories.filter(m => m.image).length} / {memories.length} memories</span>
      </motion.div>
    </motion.div>
  );
};

export default PhotoCollage;
