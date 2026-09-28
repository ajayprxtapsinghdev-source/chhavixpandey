import { useEffect, useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import birthdayContent from '../data/birthdayContent';
import MemoryPhoto from '../components/birthday/MemoryPhoto';
import ChapterAtmosphere from '../components/birthday/ChapterAtmosphere';
import jjkBackground from '../assets/JJK.png';
import gojoImage from '../assets/gojo.png';
const CursedEnergyCore = lazy(() => import('../components/3d/CursedEnergyCore'));
import '../styles/jjk.css';
import '../styles/global.css';

const terms = ['Cursed Energy', 'Cursed Technique', 'Domain Expansion', 'Reverse Cursed Technique', 'Six Eyes', 'Limitless', 'Infinity'];

export default function JJKChapter({ onNext, memory }) {
  const [phase, setPhase] = useState('idle');
  const [showDetection, setShowDetection] = useState(false);
  const [showThreat, setShowThreat] = useState(false);
  const [showResponse, setShowResponse] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [gojo, setGojo] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [showContinue, setShowContinue] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update(); mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const entries = [
      [setShowDetection, 300],
      [setShowThreat, 1000],
      [setShowResponse, 2000],
      [setShowButton, 3000]
    ];
    const timers = entries.map(([setter, delay]) => setTimeout(() => setter(true), delay));
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (phase === 'charging') {
      const id = setTimeout(() => setPhase('unstable'), reduced ? 100 : 700);
      return () => clearTimeout(id);
    }
    if (phase === 'unstable') {
      const id = setTimeout(() => setPhase('collapsing'), reduced ? 100 : 850);
      return () => clearTimeout(id);
    }
    if (phase === 'collapsing') {
      const id = setTimeout(() => { setPhase('gone'); setTimeout(() => setGojo(true), reduced ? 0 : 180); }, reduced ? 100 : 500);
      return () => clearTimeout(id);
    }
  }, [phase, reduced]);

  useEffect(() => {
    if (!gojo) return undefined;
    const id = setTimeout(() => setLeaving(true), reduced ? 250 : 1750);
    return () => clearTimeout(id);
  }, [gojo, reduced]);

  const completeReveal = () => {
    setGojo(false); setPhase('done'); setRevealed(true);
    setTimeout(() => setShowContinue(true), 2900);
  };

  const coreVisible = phase !== 'gone' && phase !== 'done';
  return (
    <section className="chapter jjk-chapter" style={{ background: 'var(--bg-primary)' }}>
      <div className="energy-field" aria-hidden="true" />
      <ChapterAtmosphere world="jjk" background={jjkBackground} />
      {coreVisible && <Suspense fallback={null}><CursedEnergyCore phase={phase} /></Suspense>}
      {phase === 'gone' && <div className="energy-flash" aria-hidden="true" />}
      <AnimatePresence>
        {gojo && <motion.div className="gojo-reveal" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.img src={gojoImage} alt="" initial={{ opacity: 0, scale: 0.25, y: 24, filter: 'brightness(3)' }} animate={leaving ? { opacity: 0, scale: 2.6, y: -20, filter: 'brightness(1)' } : { opacity: 1, scale: 1, y: 0, filter: 'brightness(1)' }} transition={{ duration: reduced ? 0.18 : leaving ? 1 : 0.7, ease: [0.16, 1, 0.3, 1] }} onAnimationComplete={() => { if (leaving) completeReveal(); }} />
        </motion.div>}
      </AnimatePresence>
      <AnimatePresence>
        {revealed && <div className="jjk-terminology-field" aria-label="Jujutsu terminology">
          {terms.map((term, i) => <motion.span key={term} className={`jjk-term term-${i + 1}`} initial={{ opacity: 0, y: reduced ? 0 : 12, filter: 'blur(10px)' }} animate={{ opacity: [0, [0.48, 0.78, 0.38, 0.68, 0.44, 0.72, 0.54][i], [0.48, 0.78, 0.38, 0.68, 0.44, 0.72, 0.54][i]], y: 0, filter: 'blur(0px)' }} transition={{ delay: reduced ? 0 : i * 0.18, duration: reduced ? 0.1 : 1.1 }}>{term}</motion.span>)}
        </div>}
      </AnimatePresence>
      <div className={`chapter-content flex-column gap-xl safe-area-top safe-area-bottom ${revealed ? 'jjk-revealed' : ''}`}>
        {!revealed && !gojo && phase !== 'gone' ? <div className="detection-screen">
          <p className="detection-header">{birthdayContent.jjk.opening.detection}</p>
          <p className={`detection-text ${showDetection ? 'visible' : ''}`}>{birthdayContent.jjk.opening.threatLabel}</p>
          <div className="threat-level"><p className={`threat-label ${showThreat ? 'visible' : ''}`}>{birthdayContent.jjk.opening.threatLabel}</p><h1 className={`threat-value glitch-text ${showThreat ? 'visible' : ''}`} data-text={birthdayContent.jjk.opening.threatValue}>{birthdayContent.jjk.opening.threatValue}</h1></div>
          <div className={`response-section ${showResponse ? 'visible' : ''}`}><p className="response-label">{birthdayContent.jjk.opening.responseLabel}</p><p className="response-value">{birthdayContent.jjk.opening.responseValue}</p></div>
          {showButton && phase === 'idle' && <motion.button className="energy-btn" onClick={() => setPhase('charging')} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>{birthdayContent.jjk.buttonText}</motion.button>}
        </div> : <motion.div className="jjk-reveal-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="jjk-level">BIRTHDAY ENERGY DETECTED <span>LEVEL 27</span></p>
          <p className="domain-label">{birthdayContent.jjk.domainExpansion}</p>
          <h2 className="domain-title">{birthdayContent.jjk.domainTitle}</h2>
          {birthdayContent.jjk.afterBurst?.map((line, index) => <p className="jjk-birthday-copy" key={line} style={{ opacity: index === 0 ? .95 : .72 }}>{line}</p>)}
          {memory && <MemoryPhoto memory={memory} layout="full" />}
          {showContinue && <motion.button className="btn jjk-continue-control" onClick={() => onNext?.()} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>{birthdayContent.jjk.continueText}</motion.button>}
        </motion.div>}
      </div>
      <div className="film-grain" aria-hidden="true" />
    </section>
  );
}
