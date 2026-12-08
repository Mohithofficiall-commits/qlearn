import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DemoModal from './components/DemoModal';
import SearchModal from './components/SearchModal';
import HomePage from './pages/HomePage';
import LearnPage from './pages/LearnPage';
import AlgorithmsPage from './pages/AlgorithmsPage';
import AlgorithmDetailPage from './pages/AlgorithmDetailPage';
import SimulatorPage from './pages/SimulatorPage';
import AITutorPage from './pages/AITutorPage';
import PracticePage from './pages/PracticePage';
import ProgressPage from './pages/ProgressPage';

const INITIAL_COMPLETED = ['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l9', 'l10', 'l13'];

function AnimatedRoutes({
  onOpenDemo,
  completedLessons,
  onToggleLesson,
  quizHistory,
  onSaveQuizScore,
}) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2 }}
        className="flex-grow-1"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage onOpenDemo={onOpenDemo} />} />
          <Route
            path="/learn"
            element={<LearnPage completedLessons={completedLessons} onToggleLesson={onToggleLesson} />}
          />
          <Route path="/algorithms" element={<AlgorithmsPage />} />
          <Route path="/algorithms/:id" element={<AlgorithmDetailPage />} />
          <Route path="/simulate" element={<SimulatorPage />} />
          <Route path="/ai-tutor" element={<AITutorPage />} />
          <Route path="/practice" element={<PracticePage onSaveQuizScore={onSaveQuizScore} />} />
          <Route
            path="/progress"
            element={<ProgressPage completedLessons={completedLessons} quizHistory={quizHistory} />}
          />
          <Route path="*" element={<HomePage onOpenDemo={onOpenDemo} />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      const saved = localStorage.getItem('qlearn_completed_lessons');
      return saved ? JSON.parse(saved) : INITIAL_COMPLETED;
    } catch {
      return INITIAL_COMPLETED;
    }
  });

  const [quizHistory, setQuizHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('qlearn_quiz_history');
      return saved ? JSON.parse(saved) : [83, 100];
    } catch {
      return [83, 100];
    }
  });

  useEffect(() => {
    localStorage.setItem('qlearn_completed_lessons', JSON.stringify(completedLessons));
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem('qlearn_quiz_history', JSON.stringify(quizHistory));
  }, [quizHistory]);

  const handleToggleLesson = (lessonId) => {
    setCompletedLessons((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
  };

  const handleSaveQuizScore = (pct) => {
    setQuizHistory((prev) => [...prev, pct]);
  };

  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Navbar onOpenSearch={() => setSearchOpen(true)} />
        <AnimatedRoutes
          onOpenDemo={() => setDemoOpen(true)}
          completedLessons={completedLessons}
          onToggleLesson={handleToggleLesson}
          quizHistory={quizHistory}
          onSaveQuizScore={handleSaveQuizScore}
        />
        <Footer />
        <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
        <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      </div>
    </BrowserRouter>
  );
}
