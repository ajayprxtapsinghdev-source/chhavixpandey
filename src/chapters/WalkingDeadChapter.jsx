import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import birthdayContent from '../data/birthdayContent';
import MemoryPhoto from '../components/birthday/MemoryPhoto';
import ChapterAtmosphere from '../components/birthday/ChapterAtmosphere';
import twdBackground from '../assets/TWD.png';
import '../styles/walkingDead.css';
import '../styles/global.css';

const WalkingDeadChapter = ({ onNext, memories }) => {
  const [visibleLines, setVisibleLines] = useState([]);
  const [showTwist, setShowTwist] = useState(false);
  const [showBirthdayReveal, setShowBirthdayReveal] = useState(false);
  const [showSurvivalKit, setShowSurvivalKit] = useState(false);
  const [activeKitItem, setActiveKitItem] = useState(null);
  const [showArchive, setShowArchive] = useState(false);
  const [showContinue, setShowContinue] = useState(false);
  const [archivePhotosVisible, setArchivePhotosVisible] = useState({});
  const [messageOpen, setMessageOpen] = useState(false);
  const [draftMessage, setDraftMessage] = useState('');
  const [fieldMessage, setFieldMessage] = useState('');

  useEffect(() => {
    const timeline = [
      { action: () => setVisibleLines(prev => [...prev, 0]), delay: 300 },
      { action: () => setVisibleLines(prev => [...prev, 1]), delay: 1000 },
      { action: () => setVisibleLines(prev => [...prev, 2]), delay: 1700 },
      { action: () => setVisibleLines(prev => [...prev, 3]), delay: 2400 },
      { action: () => setShowTwist(true), delay: 3200 },
      { action: () => setShowBirthdayReveal(true), delay: 4200 },
      { action: () => setShowSurvivalKit(true), delay: 5200 },
      { action: () => setShowArchive(true), delay: 6200 },
      { action: () => setShowContinue(true), delay: 7200 }
    ];
    const timeouts = timeline.map(t => setTimeout(t.action, t.delay));
    return () => timeouts.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (showArchive) {
      memories.slice(0, 4).forEach((memory, index) => {
        setTimeout(() => {
          setArchivePhotosVisible(prev => ({ ...prev, [memory.id]: true }));
        }, index * 300);
      });
    }
  }, [showArchive, memories]);

  const handleKitClick = (itemId) => {
    setActiveKitItem(prev => prev === itemId ? null : itemId);
  };

  const handleArchiveClick = (memoryId) => {
    setArchivePhotosVisible(prev => ({ ...prev, [memoryId]: !prev[memoryId] }));
  };

  const handleContinue = () => {
    onNext?.();
  };

  return (
    <section className="chapter walkingdead-chapter" style={{ background: 'var(--bg-primary)' }}>
      <ChapterAtmosphere world="walkingdead" background={twdBackground} />
      <div className="crt-overlay" aria-hidden="true" />
      <div className="particles" aria-hidden="true">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="walkingdead-particle"
            style={{
              left: `${(i * 41.3) % 100}%`,
              width: `${1 + (i % 3)}px`,
              height: `${1 + ((i * 2) % 3)}px`,
              animationDelay: `${(i * 2.3) % 25}s`,
              animationDuration: `${20 + (i % 10)}s`
            }}
          />
        ))}
      </div>

      <div className="chapter-content flex-column gap-xl safe-area-top safe-area-bottom">
        <div className="emergency-header">
          <motion.div
            className="day-counter"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            {birthdayContent.walkingDead.opening.day}
          </motion.div>
          <motion.div
            className="alert-text"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            {birthdayContent.walkingDead.opening.alert}
          </motion.div>
        </div>

        <motion.div className="narrative">
          {birthdayContent.walkingDead.opening.lines.map((line, index) => (
            <motion.p
              key={index}
              className={`narrative-line ${visibleLines.includes(index) ? 'visible' : ''}`}
              style={{
                fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
                marginBottom: 'var(--space-md)',
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'opacity 0.8s ease, transform 0.8s ease'
              }}
            >
              {line}
            </motion.p>
          ))}

          <motion.p
            className={`narrative-twist ${showTwist ? 'visible' : ''}`}
            style={{
              opacity: 0,
              transform: 'translateY(20px)',
              transition: 'opacity 1s ease, transform 1s ease'
            }}
          >
            {birthdayContent.walkingDead.opening.twist}
          </motion.p>

          <motion.h1
            className={`birthday-reveal ${showBirthdayReveal ? 'visible' : ''}`}
            style={{
              opacity: 0,
              transform: 'scale(0.9)',
              transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            {birthdayContent.walkingDead.opening.birthdayReveal}
          </motion.h1>
        </motion.div>

        <AnimatePresence mode="wait">
          {showSurvivalKit && (
            <motion.div
              className="survival-kit"
              key="kit"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
            >
              <p className="kit-title">SURVIVAL KIT</p>
              <div className="kit-grid">
                {birthdayContent.walkingDead.survivalKit.map((item, index) => (
                  <motion.button
                    key={item.id}
                    className={`kit-item ${activeKitItem === item.id ? 'active' : ''}`}
                    onClick={() => handleKitClick(item.id)}
                    aria-pressed={activeKitItem === item.id}
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                  >
                    <span className="kit-icon">{item.icon}</span>
                    <span className="kit-label">{item.label}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {showSurvivalKit && <div className="field-message-action">
          <button className="field-message-trigger" type="button" onClick={() => setMessageOpen(value => !value)} aria-expanded={messageOpen}>＋ LEAVE A MESSAGE</button>
          <AnimatePresence>{messageOpen && <motion.form className="field-message-panel" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} onSubmit={event => { event.preventDefault(); if (draftMessage.trim()) { setFieldMessage(draftMessage.trim()); setDraftMessage(''); setMessageOpen(false); } }}>
            <label htmlFor="field-message">FIELD NOTE</label>
            <textarea id="field-message" value={draftMessage} onChange={event => setDraftMessage(event.target.value)} maxLength={240} rows={3} placeholder="Leave a note for the next survivor…" />
            <button type="submit" disabled={!draftMessage.trim()}>PIN TO THE ARCHIVE</button>
          </motion.form>}</AnimatePresence>
          {fieldMessage && <motion.p className="field-note-received" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>NOTE RECOVERED · “{fieldMessage}”</motion.p>}
        </div>}

        <AnimatePresence mode="wait">
          {showArchive && (
            <motion.div
              className="survival-archive"
              key="archive"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
            >
              <div className="archive-header">
                <h3 className="archive-title">{birthdayContent.walkingDead.archiveTitle}</h3>
                <p className="archive-subtitle">{birthdayContent.walkingDead.archiveSubtitle}</p>
              </div>
              <div className="archive-grid">
                {memories.slice(0, 4).map((memory, index) => (
                  <motion.div
                    key={memory.id}
                    className="archive-item"
                    style={{
                      '--rotate': index % 2 === 0 ? '-1deg' : '1deg'
                    }}
                    initial={{ opacity: 0, scale: 0.9, rotate: index % 2 === 0 ? '-2deg' : '2deg' }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ delay: index * 0.15, duration: 0.4 }}
                    onClick={() => handleArchiveClick(memory.id)}
                  >
                    <div className="evidence-tag">EVIDENCE #{index + 1}</div>
                    <MemoryPhoto
                      memory={memory}
                      layout="spread"
                    />
                    <div className="archive-overlay">
                      <span className="archive-label">RECOVERED</span>
                      <span className="archive-caption">{memory.caption || 'Survivor memory fragment'}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {showContinue && (
            <motion.div
              className={`wd-continue ${showContinue ? 'visible' : ''}`}
              key="continue"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <motion.button
                className="btn"
                onClick={handleContinue}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  background: 'transparent',
                  border: '1px solid var(--accent-amber)',
                  color: 'var(--accent-amber)',
                  padding: 'var(--space-md) var(--space-2xl)'
                }}
              >
                {birthdayContent.walkingDead.continueText}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="film-grain" aria-hidden="true" />
    </section>
  );
};

export default WalkingDeadChapter;
