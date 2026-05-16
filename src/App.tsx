import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Map as MapIcon, BookOpen, Trophy, Compass, User as UserIcon, Menu, X, LogIn, Award } from 'lucide-react';
import { useAuth } from './hooks/useAuth';
import { signInWithGoogle, auth } from './lib/firebase';
import { cn } from './lib/utils';
import { INITIAL_QUIZZES, INITIAL_LANDMARKS } from './data';
import { Category, Quiz } from './types';

// Components
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import QuizList from './components/QuizList';
import QuizSession from './components/QuizSession';
import MapExplorer from './components/MapExplorer';
import ReadSection from './components/ReadSection';
import AiChat from './components/AiChat';

type View = 'dashboard' | 'quizzes' | 'map' | 'read' | 'profile' | 'quiz-session' | 'chat';

export default function App() {
  const { user, profile, loading } = useAuth();
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);

  const startQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setCurrentView('quiz-session');
  };

  const handleQuizComplete = (score: number) => {
      // Logic for quiz completion handled in QuizSession and updateProfile hook
      setCurrentView('quizzes');
      setActiveQuiz(null);
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-bg-main">
        <div className="flex flex-col items-center gap-4">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent"
          />
          <p className="font-sans font-bold text-navy uppercase tracking-widest text-xs">Synchronizing Knowledge...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-bg-main p-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md space-y-10"
        >
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-[32px] bg-primary shadow-2xl shadow-primary/20 rotate-12">
            <Compass className="h-12 w-12 text-white -rotate-12" />
          </div>
          <div className="space-y-4">
            <h1 className="font-sans text-6xl font-black tracking-tighter text-navy uppercase italic">AfriQuest</h1>
            <p className="text-xl font-medium text-gray-500 leading-relaxed">Cross the borders of history and culture. Your journey through the Mother Continent begins here.</p>
          </div>
          <button
            onClick={signInWithGoogle}
            className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-white px-8 py-5 text-gray-800 shadow-xl transition-all hover:shadow-2xl active:scale-95 border border-gray-100"
          >
            <div className="flex items-center gap-3 z-10">
              <LogIn className="h-5 w-5 text-primary" />
              <span className="font-bold text-lg">Continue with Google</span>
            </div>
          </button>
          <p className="text-xs font-black text-primary uppercase tracking-[0.2em]">Master your heritage</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-bg-main overflow-hidden font-sans">
      {/* Sidebar */}
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        profile={profile}
      />

      {/* Main Content */}
      <main className="relative flex-1 overflow-y-auto px-4 py-8 md:px-10">
        <div className="mx-auto max-w-6xl">
          <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
               <button 
                onClick={() => setIsSidebarOpen(true)}
                className="md:hidden p-3 rounded-2xl bg-white shadow-sm text-primary"
               >
                 <Menu className="h-6 w-6" />
               </button>
               <div>
                  <h2 className="font-black text-4xl text-secondary tracking-tight capitalize leading-none">
                    {currentView === 'quiz-session' ? activeQuiz?.title : (currentView === 'dashboard' ? 'Challenge Hub' : currentView)}
                  </h2>
                  <p className="text-gray-500 font-medium mt-2">
                    {currentView === 'dashboard' ? "Select a domain to test your knowledge." : "Keep exploring, world traveler."}
                  </p>
               </div>
            </div>
            
            <div className="flex items-center gap-4">
                <div className="flex flex-col items-end">
                    <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Knowledge Points</span>
                    <span className="text-2xl font-black text-primary">{profile?.xp || 0} XP</span>
                </div>
                <div className="h-12 w-px bg-gray-200 mx-2 hidden md:block" />
                <button
                    onClick={() => auth.signOut()}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-gray-400 shadow-sm hover:text-red-500 hover:shadow-md transition-all active:scale-90"
                    title="Sign Out"
                >
                    <X className="h-6 w-6" />
                </button>
            </div>
          </header>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentView === 'quiz-session' ? `quiz-${activeQuiz?.id}` : currentView}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3 }}
            >
              {currentView === 'dashboard' && <Dashboard profile={profile} quizzes={INITIAL_QUIZZES} onStartQuiz={startQuiz} />}
              {currentView === 'quizzes' && <QuizList quizzes={INITIAL_QUIZZES} profile={profile} onStartQuiz={startQuiz} />}
              {currentView === 'quiz-session' && activeQuiz && (
                <QuizSession 
                    quiz={activeQuiz} 
                    onComplete={handleQuizComplete} 
                    onCancel={() => setCurrentView('quizzes')}
                />
              )}
              {currentView === 'map' && <MapExplorer landmarks={INITIAL_LANDMARKS} profile={profile} />}
              {currentView === 'read' && <ReadSection />}
              {currentView === 'chat' && <AiChat />}
              {currentView === 'profile' && (
                <div className="rounded-3xl bg-white p-8 shadow-sm">
                  <h3 className="mb-6 font-serif text-2xl">Your Progress</h3>
                  <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Top Achievement</p>
                          <div className="flex items-center gap-4 rounded-2xl bg-[#f5f5f0] p-4">
                             <Trophy className="h-8 w-8 text-amber-500" />
                             <div>
                                <p className="font-bold">Continent Explorer</p>
                                <p className="text-xs text-gray-500">Answered questions across 5 categories</p>
                             </div>
                          </div>
                      </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
