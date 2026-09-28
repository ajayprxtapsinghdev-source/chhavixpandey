import { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import birthdayContent from '../data/birthdayContent';
import MemoryPhoto from '../components/birthday/MemoryPhoto';
import ChapterAtmosphere from '../components/birthday/ChapterAtmosphere';
import hpBackground from '../assets/HP.png';
import sortingHatImage from '../assets/hat.png';
import gryffindorImage from '../assets/pictures/CG.png';
import slytherinImage from '../assets/pictures/CS.png';
import ravenclawImage from '../assets/pictures/CR.png';
import hufflepuffImage from '../assets/pictures/CH.png';
const MagicalLetter3D = lazy(() => import('../components/3d/MagicalLetter3D'));
import '../styles/wizarding.css';
import '../styles/global.css';

const houseImages = {
  gryffindor: gryffindorImage,
  slytherin: slytherinImage,
  hufflepuff: hufflepuffImage,
  ravenclaw: ravenclawImage
};
const WizardingChapter = ({ onNext, memory }) => {
  const [letterOpen, setLetterOpen] = useState(false);
  const [selectedHouse, setSelectedHouse] = useState(null);
  const [showHouseResponse, setShowHouseResponse] = useState(false);
  const [showMemory, setShowMemory] = useState(false);
  const [showContinue, setShowContinue] = useState(false);
  const [hatActivating, setHatActivating] = useState(false);

  useEffect(() => {
    // Auto-open letter after a delay
    const timer = setTimeout(() => {
      setLetterOpen(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hatActivating) return undefined;
    const timer = setTimeout(() => {
      const houses = birthdayContent.wizarding.houses;
      const chosenHouse = houses[Math.floor(Math.random() * houses.length)];
      setSelectedHouse(chosenHouse.id);
      setHatActivating(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, [hatActivating]);

  // Reveal the Hat's result after a brief ceremonial pause.
  useEffect(() => {
    if (selectedHouse) {
      const timer = setTimeout(() => {
        setShowHouseResponse(true);
      }, 720);
      return () => clearTimeout(timer);
    }
  }, [selectedHouse]);

  useEffect(() => {
    if (showHouseResponse) {
      const timer = setTimeout(() => {
        setShowMemory(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [showHouseResponse]);

  useEffect(() => {
    if (showMemory) {
      const timer = setTimeout(() => {
        setShowContinue(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [showMemory]);

  const handleContinue = () => {
    onNext?.();
  };

  const house = birthdayContent.wizarding.houses.find(h => h.id === selectedHouse);

  return (
    <section className="chapter wizarding-chapter" style={{ background: 'var(--bg-primary)' }}>
      <ChapterAtmosphere world="wizarding" background={hpBackground} />
      <Suspense fallback={null}><MagicalLetter3D /></Suspense>
      <div className="parchment-bg" aria-hidden="true" />
      <div className="particles" aria-hidden="true">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={i}
            className="wizarding-particle"
            style={{
              left: `${(i * 37.7) % 100}%`,
              top: `${(i * 61.3) % 100}%`,
              width: `${3 + (i % 6)}px`,
              height: `${3 + ((i * 3) % 6)}px`,
              animationDelay: `${(i * 1.7) % 15}s`,
              animationDuration: `${10 + (i % 10)}s`
            }}
          />
        ))}
      </div>

      <div className="chapter-content flex-column gap-xl safe-area-top safe-area-bottom">
        <div className="letter-container">
          <motion.div
            className={`letter-envelope ${letterOpen ? 'open' : ''}`}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'center center' }}
          >
            <div className="letter-seal" />
            <AnimatePresence mode="wait">
              {letterOpen && (
                <motion.div
                  className="letter-paper"
                  key="paper"
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="letter-content">
                    <p className="letter-heading">{birthdayContent.wizarding.letter.title}</p>
                    <div className="letter-body">
                      {birthdayContent.wizarding.letter.lines.map((line, index) => (
                        <motion.p
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 + index * 0.15, duration: 0.4 }}
                          style={{
                            color: line.includes('30 September') ? 'var(--accent-warm)' : 'var(--ink-color, #2a1e10)',
                            fontWeight: line.includes('30 September') ? 600 : 400
                          }}
                        >
                          {line.startsWith('P.S. — ') ? (
                            <>
                              <strong>P.S. — </strong>
                              {line.replace('P.S. — ', '')}
                            </>
                          ) : (
                            line
                          )}
                        </motion.p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          {showHouseResponse && selectedHouse && (
            <motion.div
              className="house-response house-reveal"
              key="response"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <p className="house-response-text">{birthdayContent.wizarding.houseResponse}</p>
              <motion.h2 className="house-reveal-name" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>{house?.name}</motion.h2>
              <motion.div className="house-reveal-frame" initial={{ opacity: 0, scale: 0.88, rotateX: 9 }} animate={{ opacity: 1, scale: 1, rotateX: 0 }} transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
                <img className="house-reveal-image" src={houseImages[selectedHouse]} alt={`${house?.name} house portrait`} />
                <span className="house-reveal-spark house-spark-one" /><span className="house-reveal-spark house-spark-two" /><span className="house-reveal-spark house-spark-three" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {letterOpen && !selectedHouse && !showHouseResponse && (
          <motion.div
            className={`house-selection sorting-hat-selection ${hatActivating ? 'is-summoning' : ''}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: letterOpen ? 0.8 : 0, duration: 0.6 }}
          >
            <h2 className="sorting-hat-heading">
              THE HAT WILL DECIDE
            </h2>
            <motion.button className="sorting-hat-trigger" onClick={() => setHatActivating(true)} disabled={hatActivating} whileHover={hatActivating ? undefined : { y: -5, rotateZ: -2, scale: 1.025 }} whileTap={{ scale: 0.98 }} aria-label="Activate the Sorting Hat to choose a house">
              <img className="sorting-hat-image" src={sortingHatImage} alt="" />
              <span>{hatActivating ? 'LISTENING FOR YOUR HOUSE…' : 'LET THE HAT DECIDE'}</span>
            </motion.button>
              <p className="sorting-hat-note">A little magic is about to choose your place.</p>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          {showMemory && memory && (
            <motion.div
              className="memory-unlock"
              key="memory"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
            >
              <div className="memory-unlock-label">{birthdayContent.wizarding.memoryUnlockedText}</div>
              <MemoryPhoto
                memory={memory}
                layout="full"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {showContinue && (
            <motion.div
              className="continue-btn"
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
                  border: '1px solid var(--accent-gold)',
                  color: 'var(--accent-gold)',
                  padding: 'var(--space-md) var(--space-2xl)'
                }}
              >
                {birthdayContent.wizarding.continueText}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="film-grain" aria-hidden="true" />
    </section>
  );
};

export default WizardingChapter;
