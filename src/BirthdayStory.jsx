import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import 'antd/dist/reset.css';
import IntroChapter from './chapters/IntroChapter';
import WizardingChapter from './chapters/WizardingChapter';
import JJKChapter from './chapters/JJKChapter';
import WalkingDeadChapter from './chapters/WalkingDeadChapter';
import BookChapter from './chapters/BookChapter';
import FinalChapter from './chapters/FinalChapter';
import ChapterTransition from './components/birthday/ChapterTransition';
import birthdayContent from './data/birthdayContent';
import './styles/global.css';
import './styles/transitions.css';

const chapters = [
  { id: 'intro', title: 'CHAPTER 27', component: IntroChapter },
  { id: 'wizarding', title: 'THE WIZARDING WORLD', component: WizardingChapter },
  { id: 'jjk', title: 'CURSED ENERGY', component: JJKChapter },
  { id: 'walkingdead', title: 'SURVIVAL', component: WalkingDeadChapter },
  { id: 'book', title: 'THE BOOK', component: BookChapter },
  { id: 'final', title: 'CHAPTER 27', component: FinalChapter }
];

const BirthdayStory = () => {
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionDirection, setTransitionDirection] = useState('forward');
  const [loadedAssets, setLoadedAssets] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handler = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Preload images
  useEffect(() => {
    const allImages = [
      ...birthdayContent.memories.map(m => m.image),
      ...birthdayContent.places.map(p => p.image),
      ...birthdayContent.moments.map(m => m.image)
    ].filter(Boolean);

    let loaded = 0;
    const total = allImages.length;

    if (total === 0) {
      setLoadedAssets(true);
      return;
    }

    allImages.forEach(src => {
      const img = new Image();
      img.src = src;
      img.onload = img.onerror = () => {
        loaded++;
        if (loaded === total) setLoadedAssets(true);
      };
    });
  }, []);

  const goToNextChapter = useCallback(() => {
    if (currentChapterIndex < chapters.length - 1) {
      setTransitionDirection('forward');
      setIsTransitioning(true);
    }
  }, [currentChapterIndex]);

  const handleTransitionComplete = useCallback(() => {
    setCurrentChapterIndex(prev => prev + 1);
    setIsTransitioning(false);
  }, []);

  const getTransitionKey = useCallback(() => {
    if (currentChapterIndex >= chapters.length - 1) return null;
    const from = chapters[currentChapterIndex].id;
    const to = chapters[currentChapterIndex + 1].id;
    return `${from}-${to}`;
  }, [currentChapterIndex]);

  const CurrentChapterComponent = chapters[currentChapterIndex].component;

  const chapterProps = useMemo(() => {
    const baseProps = { onNext: goToNextChapter, onBegin: goToNextChapter };
    const memories = birthdayContent.memories.filter(m => m.image);
    const places = birthdayContent.places.filter(p => p.image);

    switch (currentChapterIndex) {
      case 1: // Wizarding
        return { ...baseProps, memory: birthdayContent.memories[0] };
      case 2: // JJK
        return { ...baseProps, memory: birthdayContent.memories[1] };
      case 3: // Walking Dead
        return { ...baseProps, memories, places };
      case 4: // Book
        return { ...baseProps, memories, places };
      default:
        return baseProps;
    }
  }, [currentChapterIndex, goToNextChapter]);

  if (!loadedAssets) {
    return (
      <div className="loading-overlay" role="status" aria-label="Loading birthday experience">
        <div className="loading-spinner" aria-hidden="true" />
        <p className="loading-text">Preparing the story...</p>
      </div>
    );
  }

  return (
    <motion.div
      className="app"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{ minHeight: '100vh', position: 'relative' }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentChapterIndex}
          className="chapter-wrapper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.5 }}
          style={{ position: 'relative', minHeight: '100vh' }}
        >
          <CurrentChapterComponent {...chapterProps} />
        </motion.div>
      </AnimatePresence>

      {/* Chapter Transition Overlay */}
      <AnimatePresence mode="wait">
        {isTransitioning && (
          <ChapterTransition
            fromChapter={chapters[currentChapterIndex].id}
            toChapter={chapters[currentChapterIndex + 1].id}
            isActive={true}
            onComplete={handleTransitionComplete}
          />
        )}
      </AnimatePresence>

      {/* Chapter Indicator */}
      {!isTransitioning && currentChapterIndex > 0 && currentChapterIndex < chapters.length - 1 && (
        <motion.div
          className="chapter-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          {chapters.slice(1, -1).map((chapter, index) => (
            <motion.div
              key={chapter.id}
              className={`chapter-dot ${index === currentChapterIndex - 1 ? 'active' : ''}`}
              initial={{ scale: 0 }}
              animate={{ scale: index === currentChapterIndex - 1 ? 1.3 : 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            />
          ))}
        </motion.div>
      )}

      {/* Chapter Title Overlay */}
      {currentChapterIndex > 0 && currentChapterIndex < chapters.length - 1 && (
        <motion.div
          className="chapter-title-overlay"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          style={{
            position: 'fixed',
            top: 'var(--space-lg)',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 5,
            pointerEvents: 'none',
            textAlign: 'center',
            fontFamily: currentChapterIndex === 1 ? "'Cinzel', Georgia, serif" : 'var(--font-mono)',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--accent-gold)',
            opacity: 0.8
          }}
        >
          {chapters[currentChapterIndex].title}
        </motion.div>
      )}
    </motion.div>
  );
};

export default BirthdayStory;
