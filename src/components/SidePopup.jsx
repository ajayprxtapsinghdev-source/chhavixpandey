import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Slides in from the side after `delaySeconds`. Clicking it opens the message.
const SidePopup = ({ delaySeconds = 30, teaser, ask, button = 'Tell me', message = [], signOff }) => {
  // message can be one long text or a list; blank lines start a new paragraph
  const paragraphs = [].concat(message).flatMap((m) => String(m).split(/\n\s*\n/)).map((m) => m.trim()).filter(Boolean);
  const [stage, setStage] = useState('hidden'); // hidden -> teaser -> open -> (closed: back to teaser)

  useEffect(() => {
    const t = setTimeout(() => setStage('teaser'), delaySeconds * 1000);
    return () => clearTimeout(t);
  }, [delaySeconds]);

  useEffect(() => {
    if (stage !== 'open') return;
    const onKey = (e) => e.key === 'Escape' && setStage('teaser');
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stage]);

  return (
    <>
      <AnimatePresence>
        {stage === 'teaser' && (
          <motion.aside
            className="popup-side"
            initial={{ x: 140, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 140, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
          >
            <button className="popup-x" onClick={() => setStage('hidden')} aria-label="Dismiss">×</button>
            <span className="popup-flower" aria-hidden="true">🌸</span>
            <p className="popup-teaser">{teaser}</p>
            <p className="popup-ask">{ask}</p>
            <button className="popup-cta" onClick={() => setStage('open')}>{button} ♥</button>
          </motion.aside>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {stage === 'open' && (
          <motion.div
            className="popup-backdrop"
            onClick={() => setStage('teaser')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="popup-letter"
              role="dialog"
              aria-modal="true"
              aria-label={ask}
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 40, scale: 0.96, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <button className="popup-x" onClick={() => setStage('teaser')} aria-label="Close" autoFocus>×</button>
              <p className="popup-letter-ask">{ask}</p>
              <div className="popup-divider" aria-hidden="true"><span />🌸<span /></div>
              {paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(0.3 + i * 0.2, 2), duration: 0.6 }}
                >
                  {p}
                </motion.p>
              ))}
              {signOff && <p className="popup-sign">{signOff}</p>}
              <button className="popup-close" onClick={() => setStage('teaser')}>Close ♥</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SidePopup;
