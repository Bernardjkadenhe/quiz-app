import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ChevronRight, CheckCircle2, XCircle, Award, Volume2, Info, Trophy } from 'lucide-react';
import { Quiz, Question } from '../types';
import { cn } from '../lib/utils';
import { useAuth } from '../hooks/useAuth';

interface QuizSessionProps {
  quiz: Quiz;
  onComplete: (score: number) => void;
  onCancel: () => void;
}

export default function QuizSession({ quiz, onComplete, onCancel }: QuizSessionProps) {
  const { updateProfile, profile } = useAuth();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      handleFinish();
    }
  };

  const handleFinish = async () => {
    const correctCount = answers.filter(a => a).length;
    const score = Math.round((correctCount / quiz.questions.length) * 100);
    
    // Update profile with XP and score
    if (profile) {
        const existingScore = profile.completedQuizzes[quiz.id] || 0;
        const newXp = score > existingScore ? quiz.xpReward : 0;
        
        await updateProfile({
            xp: (profile.xp || 0) + newXp,
            completedQuizzes: {
                ...profile.completedQuizzes,
                [quiz.id]: Math.max(existingScore, score)
            }
        });
    }

    setShowResult(true);
  };

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    setAnswers(prev => [...prev, index === currentQuestion.correctIndex]);
  };

  if (showResult) {
    const correctCount = answers.filter(a => a).length;
    const score = Math.round((correctCount / quiz.questions.length) * 100);

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto max-w-2xl text-center space-y-8 py-12"
        >
            <div className="relative mx-auto h-48 w-48">
                <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 10 }}
                    className="absolute inset-0 rounded-full bg-amber-50" 
                />
                <Trophy className="absolute inset-0 m-auto h-24 w-24 text-amber-500" />
            </div>

            <div className="space-y-2">
                <h2 className="font-serif text-4xl">Quiz Completed!</h2>
                <p className="text-gray-500 italic">You've mastered some more African history.</p>
            </div>

            <div className="grid grid-cols-2 gap-4 rounded-3xl bg-white p-8 shadow-sm">
                <div className="border-r border-gray-100">
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Score</p>
                    <p className="text-3xl font-mono font-black text-[#1a1a1a]">{score}%</p>
                </div>
                <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400">XP Earned</p>
                    <p className="text-3xl font-mono font-black text-[#5A5A40]">+{score === 100 ? quiz.xpReward : 0}</p>
                </div>
            </div>

            <button
                onClick={() => onComplete(score)}
                className="w-full rounded-2xl bg-[#1a1a1a] py-4 font-bold text-white transition-all hover:bg-black"
            >
                Continue Adventure
            </button>
        </motion.div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
            <button onClick={onCancel} className="flex items-center gap-2 text-gray-400 hover:text-gray-900 transition-colors">
                <ArrowLeft className="h-5 w-5" />
                <span className="font-medium text-sm">Exit Session</span>
            </button>
            <div className="flex items-center gap-4">
                <div className="h-2 w-32 rounded-full bg-gray-200 overflow-hidden">
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%` }}
                        className="h-full bg-[#5A5A40]"
                    />
                </div>
                <span className="text-xs font-mono font-bold text-gray-400">
                    {currentQuestionIndex + 1} / {quiz.questions.length}
                </span>
            </div>
        </div>

        {/* Question Area */}
        <div className="space-y-8">
            <motion.div
                key={currentQuestionIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-[2.5rem] bg-white p-10 shadow-sm border border-gray-100"
            >
                <span className="inline-block rounded-full bg-[#f5f5f0] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#5A5A40] mb-6">
                    {quiz.category}
                </span>
                <h3 className="font-serif text-3xl font-light text-[#1a1a1a] leading-tight">
                    {currentQuestion.question}
                </h3>

                <div className="mt-10 grid gap-4">
                    {currentQuestion.options.map((option, i) => {
                        const isSelected = selectedOption === i;
                        const isCorrectOption = i === currentQuestion.correctIndex;
                        const showCorrect = isAnswered && isCorrectOption;
                        const showWrong = isAnswered && isSelected && !isCorrectOption;

                        return (
                            <button
                                key={i}
                                disabled={isAnswered}
                                onClick={() => handleOptionSelect(i)}
                                className={cn(
                                    "flex items-center justify-between rounded-2xl border-2 p-5 transition-all text-left group",
                                    !isAnswered && "hover:border-[#5A5A40] hover:bg-[#f5f5f0]/30",
                                    isSelected && !isAnswered && "border-[#5A5A40] bg-[#f5f5f0]",
                                    showCorrect && "border-green-500 bg-green-50",
                                    showWrong && "border-red-500 bg-red-50",
                                    !isSelected && isAnswered && !isCorrectOption && "opacity-50 grayscale-[0.5]"
                                )}
                            >
                                <span className={cn(
                                    "font-medium transition-colors",
                                    showCorrect && "text-green-700",
                                    showWrong && "text-red-700",
                                    !isAnswered && "group-hover:text-[#5A5A40]"
                                )}>
                                    {option}
                                </span>
                                {showCorrect && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                                {showWrong && <XCircle className="h-5 w-5 text-red-500" />}
                            </button>
                        );
                    })}
                </div>
            </motion.div>

            {/* Explanation/Feedback */}
            <AnimatePresence>
                {isAnswered && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className={cn(
                            "rounded-3xl border p-6 flex flex-col items-center md:flex-row gap-6",
                            isCorrect ? "bg-green-50 border-green-100" : "bg-amber-50 border-amber-100"
                        )}
                    >
                         <div className={cn(
                             "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl",
                             isCorrect ? "bg-green-500" : "bg-amber-500"
                         )}>
                             {isCorrect ? <Award className="h-6 w-6 text-white" /> : <Info className="h-6 w-6 text-white" />}
                         </div>
                         <div className="flex-1 space-y-1">
                             <p className={cn("font-bold text-sm", isCorrect ? "text-green-800" : "text-amber-800")}>
                                 {isCorrect ? 'Stellar work!' : 'Keep learning!'}
                             </p>
                             <p className={cn("text-sm", isCorrect ? "text-green-700/80" : "text-amber-700/80")}>
                                 {currentQuestion.explanation}
                             </p>
                         </div>
                         <button 
                            onClick={handleNext}
                            className={cn(
                                "rounded-xl px-6 py-3 font-bold text-white transition-all shadow-md active:scale-95",
                                isCorrect ? "bg-green-600 hover:bg-green-700" : "bg-amber-600 hover:bg-amber-700"
                            )}
                         >
                            {currentQuestionIndex === quiz.questions.length - 1 ? 'Finish' : 'Next'}
                         </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    </div>
  );
}
