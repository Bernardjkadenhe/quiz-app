import { motion } from 'motion/react';
import { Compass, BookOpen, Trophy, Map as MapIcon, User as UserIcon, X, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';
import { UserProfile } from '../types';

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: any) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  profile: UserProfile | null;
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: Compass },
  { id: 'quizzes', label: 'Quizzes', icon: Trophy },
  { id: 'map', label: 'Map Explorer', icon: MapIcon },
  { id: 'read', label: 'Read & Learn', icon: BookOpen },
  { id: 'chat', label: 'Ask AfriBot', icon: MessageSquare },
  { id: 'profile', label: 'Profile', icon: UserIcon },
];

export default function Sidebar({ currentView, setCurrentView, isOpen, setIsOpen, profile }: SidebarProps) {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-navy/20 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-[300px] bg-bg-sidebar border-r border-[#D1E6E2] transition-transform md:relative md:translate-x-0",
        !isOpen && "-translate-x-full"
      )}>
        <div className="flex h-full flex-col p-8 overflow-y-auto no-scrollbar">
          <div className="mb-12 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/20 text-white font-black text-2xl uppercase italic">
                A
              </div>
              <span className="font-sans text-3xl font-black tracking-tighter text-navy uppercase italic">AfriQuest</span>
            </div>
            <button className="md:hidden" onClick={() => setIsOpen(false)}>
              <X className="h-6 w-6 text-navy/40" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Map Explorer Preview */}
            <div className="bg-white p-4 rounded-3xl shadow-sm border border-[#C5DED9]">
              <h3 className="font-black text-navy mb-3 flex items-center gap-2 text-xs tracking-widest uppercase">
                <span className="w-1.5 h-4 bg-accent rounded-full"></span>
                Map Explorer
              </h3>
              <div 
                onClick={() => setCurrentView('map')}
                className="relative bg-[#B8D8D8] rounded-2xl h-[120px] flex items-center justify-center overflow-hidden cursor-pointer group"
              >
                <div className="absolute inset-0 bg-accent/10 group-hover:bg-accent/20 transition-colors" />
                <MapIcon className="h-10 w-10 text-secondary/40 relative z-10 group-hover:scale-110 transition-transform" />
                <div className="absolute bottom-2 left-2 right-2">
                    <button className="w-full bg-accent text-white text-[10px] py-1.5 rounded-lg font-black uppercase tracking-wider shadow-sm">Explore Map</button>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-black text-navy px-2 text-xs tracking-widest uppercase opacity-50">Learning Hub</h3>
              <nav className="space-y-2">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCurrentView(item.id);
                        setIsOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-sm font-black uppercase tracking-wider transition-all duration-200",
                        isActive 
                          ? "bg-peach text-white shadow-lg shadow-peach/20" 
                          : "bg-white text-navy border border-[#D1E6E2] hover:bg-white/80"
                      )}
                    >
                      <div className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center",
                          isActive ? "bg-white/20" : "bg-gray-100"
                      )}>
                        <Icon className={cn("h-4 w-4", isActive ? "text-white" : "text-navy")} />
                      </div>
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          <div className="mt-auto pt-8">
            <div className="bg-secondary rounded-2xl p-5 text-white text-[10px]">
              <p className="font-black uppercase tracking-[0.2em] text-primary mb-2">Discovery Fact</p>
              <p className="opacity-80 leading-relaxed font-serif italic text-xs">
                The Great Pyramid of Giza is the oldest of the Seven Wonders of the Ancient World.
              </p>
            </div>
            
            <div className="mt-6 flex items-center gap-3 rounded-3xl bg-white p-4 shadow-sm border border-[#C5DED9]">
              <img 
                src={profile?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile?.uid}`} 
                alt="Profile" 
                className="h-10 w-10 rounded-xl border border-gray-100 shadow-sm"
              />
              <div className="overflow-hidden">
                <p className="truncate font-black text-navy text-xs uppercase tracking-tight">{profile?.displayName}</p>
                <div className="flex items-center gap-1">
                    <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                    <p className="text-[10px] text-gray-500 font-bold">LEGEND RANK</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
