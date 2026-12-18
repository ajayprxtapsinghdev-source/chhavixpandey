import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import 'antd/dist/reset.css';
import HomePage from './pages/HomePage';
import FirstMeetingPage from './pages/FirstMeetingPage';
import BirthdayStory from './BirthdayStory';
import { playSong, pauseSong } from './components/song';
import { firstMeeting } from './data/occasions';
import './styles/global.css';
import './styles/home.css';

// Each page has a hash so it can be linked to directly: #birthday, #first-meeting
const pages = {
  home: HomePage,
  birthday: BirthdayStory,
  'first-meeting': FirstMeetingPage
};

const readHash = () => {
  const id = window.location.hash.replace('#', '');
  return pages[id] ? id : 'home';
};

const App = () => {
  const [page, setPage] = useState(readHash);

  useEffect(() => {
    const onHashChange = () => setPage(readHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    // the song belongs to the 18 December page: stop it when she leaves (button or browser back)
    if (page !== 'first-meeting') pauseSong();
  }, [page]);

  const open = useCallback((id) => {
    // the click that opens the page also starts its song (browsers only allow sound after a click)
    if (id === 'first-meeting') playSong(firstMeeting.music.src);
    window.location.hash = id === 'home' ? '' : id;
    setPage(id);
  }, []);

  const Page = pages[page];

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Page onOpen={open} onHome={() => open('home')} />
        </motion.div>
      </AnimatePresence>

      {page !== 'home' && (
        <motion.button
          className="home-back"
          onClick={() => open('home')}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          aria-label="Back to all chapters"
        >
          ← All chapters
        </motion.button>
      )}
    </>
  );
};

export default App;
