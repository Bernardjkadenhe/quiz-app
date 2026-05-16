import { Trophy, Compass, Star, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { UserProfile, Quiz } from '../types';
import { cn } from '../lib/utils';

interface DashboardProps {
  profile: UserProfile | null;
  quizzes: Quiz[];
  onStartQuiz: (quiz: Quiz) => void;
}

export default function Dashboard({ profile, quizzes, onStartQuiz }: DashboardProps) {
  const recentQuiz = quizzes[0]; // Simplified for mock
  
  return (
    <div className="space-y-10">
      {/* Daily Progress */}
      <div className="grid gap-6 md:grid-cols-3">
        <motion.div 
            whileHover={{ y: -8 }}
            className="rounded-[32px] bg-white p-8 shadow-xl border-b-8 border-accent"
        >
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10">
            <Trophy className="h-7 w-7 text-accent" />
          </div>
          <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Knowledge XP</p>
          <h3 className="text-4xl font-black text-navy">{profile?.xp || 0}</h3>
        </motion.div>
        
        <motion.div 
            whileHover={{ y: -8 }}
            className="rounded-[32px] bg-white p-8 shadow-xl border-b-8 border-peach"
        >
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-peach/10">
            <Compass className="h-7 w-7 text-peach" />
          </div>
          <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">Explorations</p>
          <h3 className="text-4xl font-black text-navy">{Object.keys(profile?.completedQuizzes || {}).length}</h3>
        </motion.div>

        <motion.div 
            whileHover={{ y: -8 }}
            className="rounded-[32px] bg-primary p-8 shadow-xl shadow-primary/20 text-white relative overflow-hidden"
        >
          <div className="relative z-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
              <Star className="h-7 w-7 text-white" />
            </div>
            <p className="text-xs font-black uppercase tracking-widest text-white/70 mb-1">Explorer Rank</p>
            <h3 className="text-3xl font-black">Initiate</h3>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10">
              <Compass className="h-32 w-32" />
          </div>
        </motion.div>
      </div>

      {/* Recommended Quiz */}
      <div className="rounded-[40px] bg-white p-10 shadow-2xl border border-gray-100 flex flex-col lg:flex-row gap-10 items-center">
        <div className="flex-1 space-y-6">
            <div className="flex items-center gap-3">
                <span className="rounded-xl bg-bg-sidebar px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-accent border border-accent/20">
                    Featured Challenge
                </span>
                <span className="text-gray-300">/</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{recentQuiz.difficulty}</span>
            </div>
            <h4 className="font-black text-5xl text-navy tracking-tight leading-tight">Master {recentQuiz.title}</h4>
            <p className="text-lg text-gray-500 font-medium leading-relaxed max-w-xl">{recentQuiz.description}</p>
            
            <div className="flex items-center gap-6 pt-2">
                <button 
                    onClick={() => onStartQuiz(recentQuiz)}
                    className="flex items-center justify-center gap-3 rounded-2xl bg-primary px-8 py-4 font-black text-white transition-all hover:bg-coral hover:shadow-xl hover:-translate-y-1 active:translate-y-0"
                >
                    Begin Session
                    <ChevronRight className="h-5 w-5" />
                </button>
                <div className="flex -space-x-3">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-10 w-10 rounded-full border-4 border-white bg-gray-200" />
                    ))}
                    <div className="h-10 w-10 rounded-full border-4 border-white bg-navy flex items-center justify-center text-[10px] font-black text-white">+12k</div>
                </div>
            </div>
        </div>
        <div className="w-full lg:w-72 aspect-square rounded-[32px] bg-bg-sidebar flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-accent/5 group-hover:bg-accent/10 transition-colors" />
            <Trophy className="h-32 w-32 text-accent/20 group-hover:scale-110 transition-transform" />
        </div>
      </div>

      {/* Journey Stats */}
      <div className="grid gap-10 md:grid-cols-2">
          <div className="rounded-[32px] bg-secondary p-10 text-white shadow-2xl relative overflow-hidden">
              <h4 className="mb-8 font-black text-2xl uppercase tracking-tighter">Continental Coverage</h4>
              <div className="space-y-6 relative z-10">
                  <div className="flex items-center justify-between">
                      <span className="text-4xl font-black">{profile?.discoveredLandmarks.length || 0}</span>
                      <span className="text-white/50 font-black">/ 54 COUNTRIES</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-white/10 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(profile?.discoveredLandmarks.length || 1) / 0.54}%` }}
                        className="h-full rounded-full bg-primary" 
                      />
                  </div>
                  <p className="text-xs font-bold text-white/60 tracking-wider">You are in the top 15% of active explorers this month.</p>
              </div>
          </div>
          
          <div className="rounded-[32px] bg-white p-10 shadow-xl border border-gray-100">
             <h4 className="mb-6 font-black text-2xl text-navy uppercase tracking-tighter">Achievement Path</h4>
             <div className="space-y-6">
                 {[
                     { label: 'Geography Beginner', progress: 100, completed: true, color: 'bg-accent' },
                     { label: 'History Savvy', progress: 45, completed: false, color: 'bg-peach' },
                     { label: 'Map Explorer', progress: 10, completed: false, color: 'bg-coral' }
                 ].map((achievement, i) => (
                     <div key={i} className="space-y-2">
                         <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest">
                            <span className={cn(achievement.completed ? "text-navy" : "text-gray-400")}>{achievement.label}</span>
                            <span className="text-gray-400">{achievement.progress}%</span>
                         </div>
                         <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                            <div 
                                className={cn("h-full transition-all duration-1000", achievement.color)} 
                                style={{ width: `${achievement.progress}%` }} 
                            />
                         </div>
                     </div>
                 ))}
             </div>
          </div>
      </div>
    </div>
  );
}
