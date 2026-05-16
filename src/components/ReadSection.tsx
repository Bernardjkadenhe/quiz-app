import { Book, Globe, Users, ScrollText, Landmark, Cpu, Building2, UserCircle, Gavel, Medal, Newspaper, Image as ImageIcon, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { cn } from '../lib/utils';
import ReactMarkdown from 'react-markdown';

const SECTIONS = [
  { id: 'geography', icon: Globe, label: 'Geography', title: 'The Vast Landscapes of Africa', content: `
Africa is the second-largest continent in the world, both in land area and population. 
It is surrounded by the Mediterranean Sea to the north, the Isthmus of Suez and the Red Sea to the northeast, the Indian Ocean to the southeast, and the Atlantic Ocean to the west.

### Key Geographical Facts
- **Largest Desert:** The Sahara, which is almost the size of the United States.
- **Longest River:** The Nile (North-east Africa).
- **Highest Point:** Mount Kilimanjaro in Tanzania.
- **Largest Lake:** Lake Victoria (shared by Uganda, Kenya, and Tanzania).
  `},
  { id: 'history', icon: ScrollText, label: 'History', title: 'Ancient Kingdoms to Modern Nations', content: `
Africa is the cradle of humanity, with the oldest known human remains found in East Africa. 

### Great Empires
1. **Ancient Egypt:** Known for its pyramids, mummies, and hieroglyphs.
2. **Kingdom of Aksum:** A trading nation in northern Ethiopia and Eritrea.
3. **Mali Empire:** One of the wealthiest empires in history, led by Mansa Musa.
4. **Great Zimbabwe:** A vast city-state built in stone between the 11th and 15th centuries.
  `},
  { id: 'culture', icon: Users, label: 'Culture', title: 'A Tapestry of Traditions', content: `
Africa is incredibly diverse, with over 3,000 distinct ethnic groups and over 2,000 languages spoken.

### Cultural Elements
- **Music:** Rhythm is central to African music, which has influenced jazz, blues, and rock.
- **Art:** Traditional masks, sculpture, and beadwork are globally celebrated.
- **Oral Tradition:** Storytelling through "Griots" has preserved history for centuries.
  `},
  { id: 'presidents', icon: UserCircle, label: 'Politics', title: 'Presidents & Cabinets', content: `
The African Union (AU) consists of 55 member states that work towards continental integration.

### Leadership Structures
Most African nations follow a presidential or semi-presidential system. Key figures in current history include leaders working towards the "Agenda 2063" - a blueprint for transforming Africa into a global powerhouse.
  `},
  { id: 'architecture', icon: Building2, label: 'Architecture', title: 'Ancient Stones to Modern Skyscrapers', content: `
From the Adobe mosques of Djenne to the modern skylines of Nairobi and Johannesburg.

### Notable Styles
- **Sudano-Sahelian:** Characterized by mudbricks and wooden support beams (Mali).
- **Modernism:** Africa boasts some of the world's most innovative eco-friendly skyscrapers today.
  `}
];

export default function ReadSection() {
  const [activeSection, setActiveSection] = useState(SECTIONS[0]);

  return (
    <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
      {/* Navigation */}
      <div className="space-y-4">
          <h4 className="mb-6 px-4 text-xs font-black uppercase tracking-[0.2em] text-gray-400">Knowledge Archive</h4>
          <div className="space-y-2">
            {SECTIONS.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection.id === section.id;

                return (
                    <button
                        key={section.id}
                        onClick={() => setActiveSection(section)}
                        className={cn(
                            "flex w-full items-center gap-4 rounded-2xl px-5 py-5 text-left transition-all group",
                            isActive 
                                ? "bg-accent text-white shadow-xl shadow-accent/20" 
                                : "bg-white text-navy border border-gray-100 hover:bg-gray-50"
                        )}
                    >
                        <div className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                            isActive ? "bg-white/20" : "bg-accent/10 group-hover:bg-accent/20"
                        )}>
                            <Icon className={cn("h-4 w-4", isActive ? "text-white" : "text-accent")} />
                        </div>
                        <span className="font-black text-xs uppercase tracking-widest">{section.label}</span>
                    </button>
                );
            })}
          </div>
      </div>

      {/* Content Area */}
      <motion.div
        key={activeSection.id}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="rounded-[40px] bg-white p-12 shadow-2xl border border-gray-100 min-h-[700px] relative overflow-hidden"
      >
          <div className="mb-12 flex items-center justify-between border-b border-gray-100 pb-10">
              <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Manuscript</span>
                  <h3 className="font-black text-5xl text-navy tracking-tighter leading-tight max-w-xl">
                      {activeSection.title}
                  </h3>
              </div>
              <div className="hidden lg:flex w-24 h-24 bg-bg-sidebar rounded-full items-center justify-center">
                <activeSection.icon className="h-10 w-10 text-accent/40" />
              </div>
          </div>

          <div className="prose prose-stone max-w-none prose-headings:font-black prose-headings:text-navy prose-headings:uppercase prose-headings:tracking-tight prose-p:font-medium prose-p:text-lg prose-p:leading-relaxed prose-p:text-gray-600 prose-li:font-medium text-gray-600">
             <ReactMarkdown>
                 {activeSection.content}
             </ReactMarkdown>
          </div>

          <div className="mt-20 rounded-[32px] bg-secondary p-10 flex flex-col md:flex-row items-center gap-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16" />
              <div className="h-20 w-20 bg-primary rounded-[20px] flex items-center justify-center shrink-0 shadow-lg shadow-primary/20 rotate-3">
                  <Award className="h-10 w-10 text-white -rotate-3" />
              </div>
              <div className="flex-1 space-y-2 relative z-10">
                  <p className="font-black text-2xl tracking-tight">Challenge Awaits</p>
                  <p className="text-white/60 font-medium">Ready to convert this knowledge into legend status?</p>
              </div>
              <button className="whitespace-nowrap px-10 py-5 bg-white text-navy rounded-2xl font-black uppercase tracking-widest hover:bg-gray-100 transition-all shadow-xl active:scale-95 relative z-10">
                  Take Challenge
              </button>
          </div>
      </motion.div>
    </div>
  );
}
