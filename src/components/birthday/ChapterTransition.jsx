import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

const ChapterTransition = ({
  fromChapter,
  toChapter,
  isActive,
  onComplete,
  className = ''
}) => {
  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => {
        onComplete?.();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isActive, onComplete]);

  if (!isActive) return null;

  const getTransitionContent = () => {
    const key = `${fromChapter}-${toChapter}`;

    switch (key) {
      case 'intro-wizarding':
        return (
          <motion.div className="transition-magic-jjk" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <div className="magic-seal">
              <motion.div className="seal-particles" style={{ position: 'absolute', inset: 0 }}>
                {Array.from({ length: 20 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="seal-particle"
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      '--tx': `${(Math.random() - 0.5) * 400}px`,
                      '--ty': `${(Math.random() - 0.5) * 400}px`
                    }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.02, duration: 0.3 }}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>
        );

      case 'wizarding-jjk':
        return (
          <motion.div className="transition-magic-jjk closing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <div className="magic-seal">
              <motion.div className="seal-particles" style={{ position: 'absolute', inset: 0 }}>
                {Array.from({ length: 20 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="seal-particle"
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      '--tx': `${(Math.random() - 0.5) * 400}px`,
                      '--ty': `${(Math.random() - 0.5) * 400}px`
                    }}
                  />
                ))}
              </motion.div>
            </div>
            <motion.div className="energy-rift" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }} />
          </motion.div>
        );

      case 'jjk-walkingdead':
        return (
          <motion.div className="transition-jjk-wd" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <motion.div className="energy-collapse" />
            <motion.div className="glitch-overlay" />
            <motion.div className="emergence-signal">
              <div className="signal-text">EMERGENCY SIGNAL DETECTED</div>
            </motion.div>
          </motion.div>
        );

      case 'walkingdead-book':
        return (
          <motion.div className="transition-wd-book" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <motion.div className="fade-to-paper" />
            <motion.div className="book-appear" />
          </motion.div>
        );

      case 'book-final':
        return (
          <motion.div className="transition-book-final" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <motion.div className="book-close" />
            <motion.div className="darkness" />
            <motion.div className="final-text-emerge">
              <div className="emerge-line">Some people enter your life as characters.</div>
              <div className="emerge-line">Some become chapters.</div>
              <div className="emerge-line">And some...</div>
              <div className="emerge-line">somehow become part of the story itself.</div>
            </motion.div>
          </motion.div>
        );

      default:
        return (
          <motion.div className="transition-fade active" style={{ background: 'var(--bg-primary)' }} />
        );
    }
  };

  return (
    <AnimatePresence mode="wait">
      <div className={`transition-overlay ${className}`}>
        {getTransitionContent()}
      </div>
    </AnimatePresence>
  );
};

export default ChapterTransition;