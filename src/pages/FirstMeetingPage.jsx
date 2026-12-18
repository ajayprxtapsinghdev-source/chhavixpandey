import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HerGarden from '../components/garden/HerGarden';
import MusicPlayer from '../components/MusicPlayer';
import SidePopup from '../components/SidePopup';
import { firstMeeting } from '../data/occasions';

// 18 December: the garden fills the screen, music on top, a pop-up after 30 s.
// All the words live in src/data/occasions.js (firstMeeting).
const FirstMeetingPage = () => {
  const [showTitle, setShowTitle] = useState(true);

  // The title sits over the opening flight, then gets out of the way of the garden
  useEffect(() => {
    const t = setTimeout(() => setShowTitle(false), 6500);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="meet">
      <HerGarden text={firstMeeting.fireflyText} />

      <MusicPlayer src={firstMeeting.music.src} title={firstMeeting.music.title} />

      <AnimatePresence>
        {showTitle && (
          <motion.div
            className="meet-title-wrap"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            <p className="meet-date">{firstMeeting.date}</p>
            <h1 className="meet-title">{firstMeeting.title}</h1>
          </motion.div>
        )}
      </AnimatePresence>

      <SidePopup {...firstMeeting.popup} />
    </main>
  );
};

export default FirstMeetingPage;
