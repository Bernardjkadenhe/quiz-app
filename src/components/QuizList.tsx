import { Trophy, Clock, Search, Filter, Star, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Quiz, Category, UserProfile } from '../types';
import { useState, useMemo } from 'react';
import { cn } from '../lib/utils';

interface QuizListProps {
  quizzes: Quiz[];
  profile: UserProfile | null;
  onStartQuiz: (quiz: Quiz) => void;
}

export default function QuizList({ quizzes, profile, onStartQuiz }: QuizListProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateAiQuiz = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    
    try {
        const category = selectedCategory === 'all' ? 'general knowledge' : selectedCategory;
        const response = await fetch('/api/generate-quiz', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ category, difficulty: 'High-Level Academic Hard' })
        });

        if (!response.ok) throw new Error('Generation failed');
        const quizData = await response.json();
        
        const newQuiz: Quiz = {
            ...quizData,
            id: `ai-${Date.now()}`,
            category: selectedCategory === 'all' ? 'culture' : selectedCategory,
            difficulty: 'hard',
            xpReward: 1000
        };

        onStartQuiz(newQuiz);
    } catch (error) {
        console.error('Error generating quiz:', error);
        alert('Failed to generate AI challenge. Our scribes are busy, try again in a moment!');
    } finally {
        setIsGenerating(false);
    }
  };

  const filteredQuizzes = useMemo(() => {
    return quizzes.filter(q => {
      const matchesSearch = q.title.toLowerCase().includes(search.toLowerCase()) || 
                          q.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || q.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [quizzes, search, selectedCategory]);

  const categories: (Category | 'all')[] = [
    'all', 'geography', 'history', 'culture', 'wealth', 'sports', 'politics', 'science'
  ];

  const getCategoryColor = (category: Category) => {
      switch(category) {
          case 'geography': return 'border-accent';
          case 'history': return 'border-peach';
          case 'culture': return 'border-coral';
          case 'sports': return 'border-primary';
          case 'wealth': return 'border-yellow';
          default: return 'border-secondary';
      }
  };

  const getCategoryBg = (category: Category) => {
    switch(category) {
        case 'geography': return 'bg-[#E9F5F3]';
        case 'history': return 'bg-[#FEF4EC]';
        case 'culture': return 'bg-[#FDF1EE]';
        case 'sports': return 'bg-[#FFF1ED]';
        case 'wealth': return 'bg-[#FEF9F0]';
        default: return 'bg-gray-50';
    }
};

  return (
    <div className="space-y-10">
      {/* Search & Filter */}
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Find your next challenge..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-[24px] border-2 border-transparent bg-white py-4 pl-14 pr-6 outline-none focus:border-primary/20 focus:ring-4 focus:ring-primary/5 shadow-xl transition-all font-sans font-medium text-navy placeholder:text-gray-300"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide no-scrollbar pr-4">
            {categories.map(cat => (
                <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                        "whitespace-nowrap px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all",
                        selectedCategory === cat 
                            ? "bg-secondary text-white shadow-lg" 
                            : "bg-white text-navy border border-gray-100 hover:bg-gray-50"
                    )}
                >
                    {cat}
                </button>
            ))}
        </div>
      </div>

      {/* List */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredQuizzes.map((quiz, i) => {
          const isCompleted = profile?.completedQuizzes?.[quiz.id] !== undefined;
          const score = profile?.completedQuizzes?.[quiz.id];

          return (
            <motion.div
              key={quiz.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className={cn(
                  "group relative h-full flex flex-col overflow-hidden rounded-[32px] bg-white shadow-xl border-b-8 transition-all hover:shadow-2xl",
                  getCategoryColor(quiz.category)
              )}
            >
              <div className="p-8 flex-1 space-y-6">
                <div className="flex items-center justify-between">
                  <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-inner",
                      getCategoryBg(quiz.category)
                  )}>
                    {quiz.category === 'geography' ? '🌍' : quiz.category === 'history' ? '🏛️' : quiz.category === 'sports' ? '⚽' : '📜'}
                  </div>
                  {isCompleted && (
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 border border-accent/20">
                      <Trophy className="h-5 w-5 text-accent" />
                    </div>
                  )}
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{quiz.difficulty}</span>
                      {isCompleted && <span className="text-[10px] font-black text-accent uppercase tracking-widest">• PASSED {score}%</span>}
                  </div>
                  <h3 className="font-black text-2xl text-navy leading-tight tracking-tight group-hover:text-primary transition-colors">{quiz.title}</h3>
                  <p className="text-sm text-gray-500 font-medium leading-relaxed italic line-clamp-2">{quiz.description}</p>
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <Clock className="h-3.5 w-3.5 text-primary" />
                    <span>{quiz.questions.length * 2} MIN</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <Star className="h-3.5 w-3.5 text-yellow" />
                    <span>{quiz.xpReward} XP</span>
                  </div>
                </div>
              </div>

              <div className="p-8 pt-0 mt-auto">
                 <button
                    onClick={() => onStartQuiz(quiz)}
                    className={cn(
                        "w-full rounded-[18px] py-4 text-xs font-black uppercase tracking-widest transition-all shadow-md group-hover:shadow-lg active:scale-95",
                        isCompleted 
                            ? "bg-bg-sidebar text-navy hover:bg-[#D1E6E2]" 
                            : "bg-navy text-white hover:bg-secondary"
                    )}
                 >
                   {isCompleted ? 'Improve Score' : 'Start Challenge'}
                 </button>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      {filteredQuizzes.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-[40px] shadow-sm border-2 border-dashed border-gray-100">
              <div className="h-20 w-20 mb-6 text-gray-200">
                  <Search className="h-full w-full" />
              </div>
              <p className="text-gray-400 font-black uppercase tracking-widest">No challenges found in this domain.</p>
          </div>
      )}

      {/* AI Generator CTA */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-12 p-10 rounded-[40px] bg-navy text-white flex flex-col md:flex-row items-center justify-between gap-8 border-4 border-primary/20 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32" />
        <div className="flex items-center gap-6 relative z-10">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg rotate-3 group">
                <Sparkles className="h-8 w-8 text-white group-hover:scale-110 transition-transform" />
            </div>
            <div>
                <h4 className="text-2xl font-black uppercase tracking-tighter">Unlimited Challenges</h4>
                <p className="text-white/60 font-medium">Generate a fresh 10-question pro-level challenge for {selectedCategory === 'all' ? 'any category' : selectedCategory}.</p>
            </div>
        </div>
        <button 
            onClick={generateAiQuiz}
            disabled={isGenerating}
            className="whitespace-nowrap px-10 py-5 bg-primary hover:bg-coral text-white rounded-2xl font-black uppercase tracking-widest transition-all shadow-xl active:scale-95 disabled:opacity-50 relative z-10 flex items-center gap-3"
        >
            {isGenerating ? (
                <>
                    <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Consulting Archives...
                </>
            ) : (
                <>
                    Generate Hard Quiz
                    <Star className="h-5 w-5 fill-current" />
                </>
            )}
        </button>
      </motion.div>
    </div>
  );
}
