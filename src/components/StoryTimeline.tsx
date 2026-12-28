import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, History, Palette, Code2, Award, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { TIMELINE_ITEMS } from '../data/portfolioData';
import { LensMode } from '../types';
import { soundFx } from '../utils/soundEffects';
import { usePortfolioData } from '../context/PortfolioContext';

interface StoryTimelineProps {
  currentLens: LensMode;
}

export const StoryTimeline: React.FC<StoryTimelineProps> = ({ currentLens }) => {
  const [filter, setFilter] = useState<'all' | 'design' | 'engineering'>('all');
  const { data } = usePortfolioData();
  const experienceItems = (data.experience && data.experience.length > 0) ? data.experience : TIMELINE_ITEMS;

  const filteredItems = experienceItems.filter((item: any) => {
    if (filter === 'design' && item.lensType === 'engineering') return false;
    if (filter === 'engineering' && item.lensType === 'design') return false;
    return true;
  });

  return (
    <section id="story-timeline" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800/80 pb-8">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono uppercase tracking-wider">
            <History className="w-3.5 h-3.5" />
            <span>Proven Track Record</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-100 font-display tracking-tight">
            High-Impact Career Milestones
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            A proven trajectory of creating multi-million dollar business value, leading UX research, and engineering robust front-end architectures for scale.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex gap-2 bg-slate-900 p-1 rounded-2xl border border-slate-800 text-xs">
          {[
            { id: 'all', label: 'All Milestones' },
            { id: 'design', label: 'Design & Brand Craft' },
            { id: 'engineering', label: 'Engineering & Systems' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => {
                soundFx.playPop(500);
                setFilter(f.id as any);
              }}
              className={`px-3 py-1.5 rounded-xl font-mono transition-all cursor-pointer ${
                filter === f.id ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Vertical Timeline Track */}
      <div className="relative border-l-2 border-indigo-500/30 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
        {filteredItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative group"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-indigo-500 group-hover:bg-indigo-600 group-hover:scale-125 transition-all flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-indigo-400" />
            </div>

            {/* Card */}
            <div className="p-6 rounded-3xl liquid-glass border border-white/15 hover:border-[#E06D91]/40 shadow-2xl space-y-4 transition-all">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3.5 py-0.5 rounded-full bg-[#E7EFE0] border border-[#8EA86B] text-[#4F6A2F] text-xs font-mono font-bold shadow-sm">
                  {item.year}
                </span>
                <span className="text-xs font-mono text-[#E06D91] font-bold">{item.organization}</span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#F4F0EA] font-syne">
                  {item.title}
                </h3>
                <div className="text-xs font-mono text-[#DE6D91] font-medium mt-0.5">
                  {item.role}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {item.description}
              </p>

              {/* Graphical Highlights Pills */}
              {item.highlights && item.highlights.length > 0 && (
                <div className="pt-3 border-t border-white/10 flex flex-wrap gap-2 text-xs">
                  {item.highlights.map((h, i) => (
                    <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-200 text-[11px] font-mono">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8EA86B] shrink-0" />
                      <span>{h}</span>
                    </span>
                  ))}
                </div>
              )}
            </div>

          </motion.div>
        ))}
      </div>

    </section>
  );
};
