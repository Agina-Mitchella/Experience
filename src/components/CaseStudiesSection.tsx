import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Palette, Code2, ExternalLink, Layers, CheckCircle2, SlidersHorizontal } from 'lucide-react';
import { CASE_STUDIES } from '../data/portfolioData';
import { CaseStudy, LensMode } from '../types';
import { soundFx } from '../utils/soundEffects';
import { usePortfolioData } from '../context/PortfolioContext';

interface CaseStudiesSectionProps {
  currentLens: LensMode;
  onSelectCaseStudy: (caseStudy: CaseStudy) => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  currentLens,
  onSelectCaseStudy
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const { data } = usePortfolioData();
  const caseStudiesList = (data.caseStudies && data.caseStudies.length > 0) ? data.caseStudies : CASE_STUDIES;

  const baseCategories = ['All', 'AI Agent', 'Design System', 'Mobile & Web App', 'E-Commerce CRO', 'UX/UI & Product'];
  // Collect any additional categories present in current case studies
  const dynamicCategories = Array.from(new Set(caseStudiesList.map(s => s.category).filter(Boolean)));
  const categories = Array.from(new Set([...baseCategories, ...dynamicCategories]));

  const filteredStudies = caseStudiesList.filter((study) => {
    if (selectedCategory !== 'All' && study.category !== selectedCategory) return false;
    return true;
  });

  return (
    <section id="case-studies" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800/80 pb-8">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>Featured Case Studies</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-100 font-display tracking-tight">
            Selected High-Impact Works
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Real-world product transformations combining empirical user research, dark/light design tokens, and modular React architecture.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                soundFx.playPop(500);
                setSelectedCategory(cat);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white font-bold shadow-md'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Case Studies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredStudies.map((study) => (
          <motion.div
            key={study.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="group relative rounded-3xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-white/25 shadow-2xl overflow-hidden flex flex-col justify-between"
          >
            {/* Top Cover Image with Crisp HD Fitting */}
            <div className="relative aspect-[16/10] sm:aspect-video overflow-hidden bg-[#121814] border-b border-white/10 flex items-center justify-center">
              {/* Subtle ambient fill only if containment is active */}
              {study.imageFit === 'contain' && (
                <img
                  src={study.heroImage}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover filter blur-lg opacity-25 scale-105 pointer-events-none"
                />
              )}

              {/* Main HD Image - Razor sharp native rendering */}
              <img
                src={study.heroImage}
                alt={study.title}
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="async"
                className={`relative z-10 w-full h-full group-hover:scale-[1.02] transition-transform duration-300 ${
                  study.imageFit === 'contain'
                    ? 'object-contain p-2'
                    : `object-cover ${
                        study.imagePosition === 'center'
                          ? 'object-center'
                          : study.imagePosition === 'bottom'
                          ? 'object-bottom'
                          : 'object-top'
                      }`
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none opacity-30 group-hover:opacity-10 transition-opacity z-10" />

              {/* Category Badge */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full backdrop-blur-md bg-slate-950/80 border border-white/15 text-slate-200 text-[11px] font-mono z-20">
                {study.category}
              </div>

              {/* Corner Link */}
              {(() => {
                const isRequest = Boolean(
                  study.isRequestOnly ||
                  study.requestUrl ||
                  study.title?.toLowerCase().includes('monsiel') ||
                  study.title?.toLowerCase().includes('worklin') ||
                  study.client?.toLowerCase().includes('monsiel') ||
                  study.client?.toLowerCase().includes('worklin')
                );
                const studyLink = isRequest
                  ? (study.requestUrl || "#contact")
                  : (study.projectUrl || study.liveUrl || study.prototypeUrl || study.figmaUrl || study.githubUrl || data.about?.linkedinUrl || "https://www.linkedin.com/in/mitchella-agina/");
                const studyLabel = isRequest
                  ? 'Request Link'
                  : (study.projectUrl ? 'Live Project' : (study.prototypeUrl ? 'View' : (study.liveUrl ? 'Live Site' : (study.figmaUrl ? 'Figma' : 'Link'))));

                return (
                  <a
                    href={studyLink}
                    target={studyLink.startsWith('#') ? undefined : (studyLink.startsWith('mailto:') ? undefined : "_blank")}
                    rel="noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (studyLink.startsWith('#')) {
                        e.preventDefault();
                        const targetEl = document.querySelector(studyLink);
                        if (targetEl) {
                          targetEl.scrollIntoView({ behavior: 'smooth' });
                        } else {
                          window.location.hash = studyLink;
                        }
                      }
                    }}
                    className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-[#121814]/90 hover:bg-[#E06D91] text-[#F4F0EA] hover:text-white text-xs font-mono font-medium shadow-lg z-20 flex items-center gap-1.5 transition-all cursor-pointer group/link border border-white/20 hover:border-[#E06D91]"
                    title={isRequest ? "Request Case Study Link" : "Open Project Link"}
                  >
                    <span>{studyLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                );
              })()}

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-300">
                <span className="font-mono text-slate-400">{study.client} • {study.year}</span>
              </div>
            </div>

            {/* Case Body Details */}
            <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-100 group-hover:text-indigo-300 transition-colors font-display">
                  {study.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {study.subtitle}
                </p>
              </div>

              {/* Dynamic Lens Tags */}
              {(() => {
                const designTags = Array.isArray(study?.tags?.design) 
                  ? study.tags.design 
                  : (typeof study?.tags?.design === 'string' ? (study.tags.design as string).split(',').map(s => s.trim()).filter(Boolean) : []);
                const engTags = Array.isArray(study?.tags?.engineering) 
                  ? study.tags.engineering 
                  : (typeof study?.tags?.engineering === 'string' ? (study.tags.engineering as string).split(',').map(s => s.trim()).filter(Boolean) : []);

                return (
                  <div className="space-y-2">
                    {currentLens !== 'engineering' && designTags.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <Palette className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                        {designTags.slice(0, 3).map((dt, i) => (
                          <span key={i} className="px-2 py-0.5 rounded-md bg-rose-500/10 text-rose-300 border border-rose-500/20 font-mono">
                            {dt}
                          </span>
                        ))}
                      </div>
                    )}

                    {currentLens !== 'design' && engTags.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <Code2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        {engTags.slice(0, 3).map((et, i) => (
                          <span key={i} className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-mono">
                            {et}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Action Button */}
              <button
                onClick={() => {
                  soundFx.playChime();
                  onSelectCaseStudy(study);
                }}
                className="w-full py-3 px-4 rounded-2xl backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-100 text-xs font-bold font-mono transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md group/btn"
              >
                <span>Read Interactive Breakdown</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>

            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
};
