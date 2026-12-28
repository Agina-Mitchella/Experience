import React from 'react';
import { motion } from 'motion/react';
import { Quote, Award } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioContext';

export const TestimonialsSection: React.FC = () => {
  const { data } = usePortfolioData();
  
  if (data.showTestimonials === false) {
    return null;
  }

  const testimonials = data.testimonials || [];

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-8 border-y border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full liquid-glass-pill text-[#E06D91] text-xs font-mono uppercase tracking-wider font-bold">
            <Award className="w-3.5 h-3.5" />
            <span>Social Proof & Endorsements</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F4F0EA] font-syne tracking-tight">
            What Engineering & Product Leaders Say
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Endorsements from executives who experienced the dual-discipline velocity boost of working with Mitchella.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <motion.div
              key={t.id}
              whileHover={{ y: -6 }}
              className="p-6 rounded-3xl liquid-glass space-y-5 shadow-2xl flex flex-col justify-between transition-all hover:border-[#E06D91]/50"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Quote className="w-8 h-8 text-[#E06D91]/50" />
                  <span className="px-3 py-1 rounded-full liquid-glass-pill text-[#E06D91] font-mono text-[10px] font-bold">
                    {t.impactMetric}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-200 italic leading-relaxed font-sans">
                  "{t.quote}"
                </p>
              </div>

              {/* Author */}
              <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.author}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-[#E06D91]/50"
                />
                <div>
                  <div className="text-xs font-bold text-[#F4F0EA] font-syne">{t.author}</div>
                  <div className="text-[10px] font-mono text-slate-400">{t.role} • {t.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
