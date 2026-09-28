import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import birthdayContent from '../data/birthdayContent';
import MemoryPhoto from '../components/birthday/MemoryPhoto';
import PlaceMemory from '../components/birthday/PlaceMemory';
import PhotoCollage from '../components/birthday/PhotoCollage';
import '../styles/book.css';
import '../styles/global.css';

const BookChapter = ({ onNext, memories, places }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentSpread, setCurrentSpread] = useState(0);
  const [visibleItems, setVisibleItems] = useState({});
  const bookRef = useRef(null);
  const pageRefs = useRef({});

  // Define spreads (2 pages each)
  const spreads = [
    { left: 'love', right: 'survived' },
    { left: 'accomplished', right: 'laugh' },
    { left: 'places', right: 'memories' },
    { left: 'admire', right: 'hope' }
  ];

  const getPageData = (pageId) => {
    const page = birthdayContent.book.pages.find(p => p.id === pageId);
    if (!page) return null;

    if (pageId === 'places') {
      return { ...page, items: places.map(p => p.name) };
    }
    if (pageId === 'memories') {
      return { ...page, items: memories.map(m => m.caption) };
    }
    return page;
  };

  const totalSpreads = spreads.length;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isOpen) {
      // Show items on current spread with stagger
      const currentSpreadPages = spreads[currentSpread];
      [currentSpreadPages.left, currentSpreadPages.right].forEach((pageId, pageIndex) => {
        const pageData = getPageData(pageId);
        if (pageData?.items) {
          pageData.items.forEach((_, itemIndex) => {
            setTimeout(() => {
              setVisibleItems(prev => ({ ...prev, [`${pageId}-${itemIndex}`]: true }));
            }, (pageIndex * 4 + itemIndex) * 150);
          });
        }
      });
    }
  }, [isOpen, currentSpread]);

  const nextSpread = useCallback(() => {
    if (currentSpread < totalSpreads - 1) {
      setVisibleItems({});
      setCurrentSpread(prev => prev + 1);
    } else {
      // Show continue button on last spread
      setTimeout(() => {
        setVisibleItems(prev => ({ ...prev, 'show-continue': true }));
      }, 500);
    }
  }, [currentSpread, totalSpreads]);

  const prevSpread = useCallback(() => {
    if (currentSpread > 0) {
      setVisibleItems({});
      setCurrentSpread(prev => prev - 1);
    }
  }, [currentSpread]);

  const handleCloseBook = () => {
    onNext?.();
  };

  const currentSpreadData = spreads[currentSpread];
  const leftPageData = getPageData(currentSpreadData.left);
  const rightPageData = getPageData(currentSpreadData.right);

  const renderPageItems = (pageData, pageId) => {
    if (!pageData) return null;

    // Special handling for photo spreads
    if (pageId === 'places') {
      return (
        <motion.div className="page-items" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {places.slice(0, 2).map((place, index) => (
            <PlaceMemory
              key={place.id}
              place={place}
              className="place-in-book"
            />
          ))}
          {places.length > 2 && (
            <motion.p
              className="page-item placeholder"
              style={{ textAlign: 'center', marginTop: 'var(--space-lg)', opacity: 0.6 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
            >
              + {places.length - 2} more places...
            </motion.p>
          )}
        </motion.div>
      );
    }

    if (pageId === 'memories') {
      return (
        <motion.div className="page-items" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <PhotoCollage
            memories={memories.slice(2, 6)}
            maxVisible={4}
          />
        </motion.div>
      );
    }

    // Regular text items
    return (
      <motion.div className="page-items" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        {pageData.items.map((item, index) => (
          <motion.p
            key={`${pageId}-${index}`}
            className={`page-item ${visibleItems[`${pageId}-${index}`] ? 'visible' : ''} ${item.startsWith('ADD') ? 'placeholder' : ''}`}
            style={{
              opacity: visibleItems[`${pageId}-${index}`] ? 1 : 0,
              transform: visibleItems[`${pageId}-${index}`] ? 'translateX(0)' : 'translateX(-20px)',
              transition: 'opacity 0.4s ease, transform 0.4s ease'
            }}
          >
            {item}
          </motion.p>
        ))}
      </motion.div>
    );
  };

  return (
    <section className="chapter book-chapter" style={{ background: 'var(--bg-primary)' }}>
      <div className="book-container">
        <motion.div
          ref={bookRef}
          className={`book ${isOpen ? 'open' : ''}`}
          initial={false}
          animate={{ rotateY: isOpen ? 0 : -5, rotateX: isOpen ? 0 : 2, y: isOpen ? [0, -4, 0] : 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], y: { repeat: Infinity, duration: 7, ease: 'easeInOut' } }}
          style={{ transformOrigin: 'center center' }}
        >
          {/* Cover */}
          <motion.div
            className="book-cover"
            initial={false}
            animate={{ rotateY: isOpen ? -170 : 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left center' }}
          >
            <h1 className="cover-title">{birthdayContent.book.title}</h1>
            <p className="cover-subtitle">A story written for Chhavi</p>
            <div className="cover-decoration" />
            <p className="cover-author">Chapter 27 — Still being written</p>
          </motion.div>

          {/* Spine */}
          <div className="book-spine" />

          {/* Pages */}
          <div className="book-pages">
            {/* Left Page */}
            <motion.div
              className="page page-left"
              initial={false}
              animate={{ rotateY: isOpen ? 0 : -180 }}
              transition={{ duration: 1.2, delay: isOpen ? 0.3 : 0, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left center', backfaceVisibility: 'hidden' }}
            >
              <div className="page-content">
                <div className="page-number">Page {currentSpread * 2 + 1}</div>
                {leftPageData && (
                  <>
                    <h2 className="page-title">{leftPageData.title}</h2>
                    {renderPageItems(leftPageData, currentSpreadData.left)}
                  </>
                )}
              </div>
            </motion.div>

            {/* Right Page */}
            <motion.div
              className="page page-right"
              initial={false}
              animate={{ rotateY: isOpen ? 0 : 180 }}
              transition={{ duration: 1.2, delay: isOpen ? 0.3 : 0, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'right center', backfaceVisibility: 'hidden' }}
            >
              <div className="page-content">
                <div className="page-number">Page {currentSpread * 2 + 2}</div>
                {rightPageData && (
                  <>
                    <h2 className="page-title">{rightPageData.title}</h2>
                    {renderPageItems(rightPageData, currentSpreadData.right)}
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Navigation */}
      <motion.div
        className="book-nav"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpen ? 1 : 0 }}
        transition={{ delay: isOpen ? 1.5 : 0, duration: 0.5 }}
      >
        <button
          className="book-nav-btn"
          onClick={prevSpread}
          disabled={currentSpread === 0}
          aria-label="Previous spread"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          <span>TURN BACK</span>
        </button>
        <button
          className="book-nav-btn"
          onClick={nextSpread}
          disabled={currentSpread === totalSpreads - 1 && visibleItems['show-continue']}
          aria-label="Next spread"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 6l6 6-6 6" />
          </svg>
          <span>TURN PAGE</span>
        </button>
      </motion.div>

      <motion.div
        className="page-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpen ? 1 : 0 }}
        transition={{ delay: isOpen ? 1.5 : 0, duration: 0.5 }}
      >
        Spread {currentSpread + 1} / {totalSpreads}
      </motion.div>

      <AnimatePresence mode="wait">
        {visibleItems['show-continue'] && (
          <motion.div
            className="book-continue visible"
            key="continue"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <motion.button
              className="btn book-finish-btn"
              onClick={handleCloseBook}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ padding: 'var(--space-md) var(--space-2xl)' }}
            >
              {birthdayContent.book.continueText}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="film-grain" aria-hidden="true" />
    </section>
  );
};

export default BookChapter;
