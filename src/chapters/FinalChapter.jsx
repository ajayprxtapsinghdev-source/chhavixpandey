import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import birthdayContent from '../data/birthdayContent';
import CelebrationBackdrop from '../components/birthday/CelebrationBackdrop';
import '../styles/final.css';
import '../styles/global.css';

const ambientParticles = Array.from({ length: 20 }, (_, i) => ({
  left: `${(i * 47 + 13) % 100}%`,
  size: `${2 + (i % 4)}px`,
  delay: `${(i * 7) % 30}s`,
  duration: `${25 + (i % 5) * 3}s`
}));

const FinalChapter = () => {
  const [visibleLines, setVisibleLines] = useState([]);
  const [showChapterTitle, setShowChapterTitle] = useState(false);
  const [showSubtext, setShowSubtext] = useState(false);
  const [showBirthdayTitle, setShowBirthdayTitle] = useState(false);
  const [showFinalMessage, setShowFinalMessage] = useState(false);
  const [showSignature, setShowSignature] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    const timeline = [
      { action: () => setVisibleLines(prev => [...prev, 0]), delay: 500 },
      { action: () => setVisibleLines(prev => [...prev, 1]), delay: 1200 },
      { action: () => setVisibleLines(prev => [...prev, 2]), delay: 2200 },
      { action: () => setVisibleLines(prev => [...prev, 3]), delay: 3200 },
      { action: () => setShowChapterTitle(true), delay: 4000 },
      { action: () => setShowSubtext(true), delay: 4600 },
      { action: () => { setShowBirthdayTitle(true); setShowCelebration(true); }, delay: 5300 },
      { action: () => setShowFinalMessage(true), delay: 6100 },
      { action: () => setShowSignature(true), delay: 6900 }
    ];
    const timeouts = timeline.map(t => setTimeout(t.action, t.delay));
    return () => timeouts.forEach(clearTimeout);
  }, []);

  return (
    <section className="chapter final-chapter" style={{ background: 'var(--bg-primary)' }}>
      <CelebrationBackdrop className="final-gradient" />
      {showCelebration && (
        <>
          <div className="birthday-balloons" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => (
              <span key={i} className="birthday-balloon" style={{ '--left': `${6 + i * 14}%`, '--width': `${42 + (i % 3) * 12}px`, '--duration': `${12 + (i % 4) * 2}s`, '--delay': `${(i % 5) * 0.55}s`, '--balloon-color': ['#e989aa', '#967ed0', '#71c8ad', '#f0bd58', '#85b8e0', '#db91c9', '#8cc99b'][i] }} />
            ))}
          </div>
          <div className="birthday-confetti" aria-hidden="true">
            {Array.from({ length: 34 }, (_, i) => (
              <span key={i} className="birthday-confetti-piece" style={{ '--confetti-x': `${((i * 37) % 17 - 8) * 7}vw`, '--confetti-y': `${28 + (i * 19) % 60}vh`, '--confetti-turn': `${((i * 47) % 720) - 360}deg`, '--confetti-delay': `${(i % 6) * 0.06}s`, '--confetti-color': ['#e989aa', '#967ed0', '#71c8ad', '#f0bd58', '#85b8e0'][i % 5] }} />
            ))}
          </div>
        </>
      )}
      <div className="particles" aria-hidden="true">
          {ambientParticles.map((particle, i) => (
          <motion.div
            key={i}
            className="final-particle"
            style={{
              left: particle.left,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
              animationDuration: particle.duration
            }}
          />
        ))}
      </div>

      <div className="chapter-content flex-column gap-xl safe-area-top safe-area-bottom">
        <motion.div className="text-sequence">
          {birthdayContent.final.lines.map((line, index) => (
            <motion.p
              key={index}
              className={`sequence-line ${visibleLines.includes(index) ? 'visible' : ''}`}
              style={{
                opacity: visibleLines.includes(index) ? 1 : 0,
                transform: visibleLines.includes(index) ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
                transition: 'opacity 1.2s ease, transform 1.2s ease'
              }}
            >
              {line}
            </motion.p>
          ))}
        </motion.div>

        <motion.h1
          className={`final-chapter-title ${showChapterTitle ? 'visible' : ''}`}
          style={{
            opacity: 0,
            transform: 'scale(0.9)',
            transition: 'opacity 1.5s cubic-bezier(0.16, 1, 0.3, 1), transform 1.5s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          {birthdayContent.final.chapterTitle}
        </motion.h1>

        <motion.p
          className={`final-subtext ${showSubtext ? 'visible' : ''}`}
          style={{
            opacity: 0,
            transform: 'translateY(20px)',
            transition: 'opacity 1.5s ease, transform 1.5s ease'
          }}
        >
          {birthdayContent.final.subtext}
        </motion.p>

        <motion.h2
          className={`birthday-title ${showBirthdayTitle ? 'visible' : ''}`}
          style={{
            opacity: 0,
            transform: 'translateY(30px)',
            transition: 'opacity 1s ease, transform 1s ease'
          }}
        >
          {birthdayContent.final.birthdayTitle}
          <span className="heart" aria-label="heart">❤️</span>
        </motion.h2>
        <motion.p className={`final-date ${showBirthdayTitle ? 'visible' : ''}`} initial={{ opacity: 0, y: 10 }} animate={showBirthdayTitle ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }} transition={{ duration: 0.8, delay: 0.2 }}>{birthdayContent.birthday}</motion.p>

        <motion.div
          className={`final-message ${showFinalMessage ? 'visible' : ''}`}
          style={{
            opacity: 0,
            transform: 'translateY(30px)',
            transition: 'opacity 1s ease, transform 1s ease'
          }}
        >
          <div className="final-message-content">
            {birthdayContent.final.finalMessage}
          </div>
        </motion.div>

        <motion.div
          className={`final-signature ${showSignature ? 'visible' : ''}`}
          style={{
            opacity: 0,
            transform: 'translateY(20px)',
            transition: 'opacity 1s ease, transform 1s ease'
          }}
        >
          <div className="signature-line" />
          <p className="signature-name">With all my love, always</p>
        </motion.div>
      </div>

      <div className="film-grain" aria-hidden="true" />
    </section>
  );
};

export default FinalChapter;
