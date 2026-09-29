import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import birthdayContent from '../data/birthdayContent';
import CelebrationBackdrop from '../components/birthday/CelebrationBackdrop';
import landingImage from '../assets/landing.png';
import '../styles/intro.css';
import '../styles/global.css';

const IntroChapter = ({ onBegin }) => {
  const reduceMotion = useReducedMotion();
  const [visibleLines, setVisibleLines] = useState([]);
  const [showDate, setShowDate] = useState(false);
  const [showChapterTitle, setShowChapterTitle] = useState(false);
  const [showSubtext, setShowSubtext] = useState(false);
  const [showCTA, setShowCTA] = useState(false);
  const particlesRef = useRef([]);

  useEffect(() => {
    // Sequence the text reveals
    const timeline = [
      { action: () => setVisibleLines(prev => [...prev, 0]), delay: 500 },
      { action: () => setVisibleLines(prev => [...prev, 1]), delay: 1100 },
      { action: () => setVisibleLines(prev => [...prev, 2]), delay: 1900 },
      { action: () => setShowDate(true), delay: 2700 },
      { action: () => setShowChapterTitle(true), delay: 3400 },
      { action: () => setShowSubtext(true), delay: 4000 },
      { action: () => setShowCTA(true), delay: 4600 }
    ];

    const timeouts = timeline.map(t => setTimeout(t.action, t.delay));
    return () => timeouts.forEach(clearTimeout);
  }, []);

  // Generate particles
  useEffect(() => {
    const particles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 20}s`,
      duration: `${15 + Math.random() * 10}s`,
      size: `${2 + Math.random() * 4}px`
    }));
    particlesRef.current = particles;
  }, []);

  const handleBegin = () => {
    onBegin?.();
  };

  return (
    <section className="chapter intro-chapter" style={{ background: 'var(--bg-primary)' }}>
      <CelebrationBackdrop className="opening-gradient" />
      <div className="particles" aria-hidden="true">
        {particlesRef.current.map(p => (
          <motion.div
            key={p.id}
            className="intro-particle"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0] }}
            transition={{ duration: parseFloat(p.duration), repeat: Infinity, ease: 'linear' }}
          />
        ))}
      </div>

      <div className="chapter-content flex-column gap-lg safe-area-top safe-area-bottom">
        <div className="opening-cake" aria-hidden="true">
          <svg viewBox="0 0 180 150" role="presentation" focusable="false">
            <defs>
              <linearGradient id="cake-icing" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#fffdf6" /><stop offset="1" stopColor="#f5d9ed" /></linearGradient>
              <linearGradient id="cake-sponge" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#efb37f" /><stop offset="1" stopColor="#c97d69" /></linearGradient>
            </defs>
            <ellipse cx="90" cy="132" rx="61" ry="9" fill="#745975" opacity=".16" />
            <path d="M26 119c0-4 4-7 9-7h110c5 0 9 3 9 7v5c0 4-4 7-9 7H35c-5 0-9-3-9-7z" fill="#fff7ec" stroke="#d8bfd8" strokeWidth="2" />
            <path d="M43 71h94v42c0 5-4 9-9 9H52c-5 0-9-4-9-9z" fill="url(#cake-sponge)" stroke="#b87472" strokeWidth="2" />
            <path d="M43 73c9-7 15 3 24-1s14-6 23-1 16 3 24-1 15 5 23 0v14c-7 3-11-2-15-1-5 1-4 9-9 9s-4-8-9-8-6 7-11 7-6-8-11-8-6 9-11 8-5-8-10-8-8 5-18 1z" fill="url(#cake-icing)" />
            <path d="M58 67c2-15 13-24 32-24s30 9 32 24c-8 4-12-3-19 0s-10 4-16 0-11 5-17 1-7-4-12-1z" fill="#fff8f1" stroke="#e4c5dc" strokeWidth="2" />
            <path d="M70 50c3-7 8-9 12-6-1 5-5 8-12 6zm27-3c3-7 9-8 12-4-2 5-6 7-12 4z" fill="#df7797" />
            <path d="M77 43l-4-5m4 5 5-5m26 7 4-6m-4 6-6-3" stroke="#76a883" strokeWidth="3" strokeLinecap="round" />
            <text x="90" y="108" fill="#fff4e8" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontSize="19" fontWeight="600" letterSpacing="2">27</text>
            <circle cx="55" cy="99" r="2" fill="#f6d17e" /><circle cx="124" cy="104" r="2" fill="#f6d17e" /><circle cx="67" cy="114" r="1.6" fill="#f6d17e" /><circle cx="113" cy="94" r="1.6" fill="#f6d17e" />
          </svg>
        </div>
        <motion.img
          className="opening-illustration"
          src={landingImage}
          alt=""
          aria-hidden="true"
          initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
        />
        {/* <motion.div
          className="intro-text-sequence"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {birthdayContent.opening.lines.map((line, index) => (
            <motion.p
              key={index}
              className={`intro-title line ${visibleLines.includes(index) ? 'visible' : ''}`}
              style={{
                fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                fontWeight: 300,
                lineHeight: 1.5,
                color: 'var(--text-primary)',
                marginBottom: 'var(--space-lg)',
                opacity: 0,
                transform: 'translateY(30px)',
                transition: 'opacity 1s ease, transform 1s ease'
              }}
              initial={false}
            >
              {line}
            </motion.p>
          ))}
        </motion.div> */}

        <motion.div
          className="intro-date"
          style={{
            opacity: showDate ? 1 : 0,
            transform: showDate ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 1s ease, transform 1s ease'
          }}
        >
          {birthdayContent.opening.date}
        </motion.div>

        <motion.h1
          className="intro-chapter-title"
          style={{
            opacity: showChapterTitle ? 1 : 0,
            transform: showChapterTitle ? 'scale(1)' : 'scale(0.9)',
            transition: 'opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          {birthdayContent.opening.chapterTitle}
        </motion.h1>

        <motion.p
          className="intro-subtext"
          style={{
            opacity: showSubtext ? 1 : 0,
            transform: showSubtext ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 1s ease, transform 1s ease'
          }}
        >
          {birthdayContent.opening.subtext}
        </motion.p>

        <motion.div
          className="intro-cta"
          style={{
            opacity: showCTA ? 1 : 0,
            transform: showCTA ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 1s ease, transform 1s ease'
          }}
        >
          <motion.button
            className="btn btn-primary"
            onClick={handleBegin}
            style={{
              padding: 'var(--space-lg) var(--space-3xl)',
              fontSize: '1.1rem',
              borderRadius: '2px',
              background: 'linear-gradient(135deg, var(--accent-gold), #b89030)',
              boxShadow: '0 0 40px rgba(201, 160, 64, 0.3)'
            }}
            whileHover={{ scale: 1.02, boxShadow: '0 0 60px rgba(201, 160, 64, 0.5)' }}
            whileTap={{ scale: 0.98 }}
          >
            {birthdayContent.opening.ctaText}
          </motion.button>
        </motion.div>
      </div>

      <div className="film-grain" aria-hidden="true" />
    </section>
  );
};

export default IntroChapter;
