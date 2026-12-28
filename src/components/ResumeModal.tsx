import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, FileText, CheckCircle2, Award, Briefcase, GraduationCap, Code2, Palette, Sparkles } from 'lucide-react';
import { MITCHELLA_INFO, CASE_STUDIES, EDUCATION_ITEMS, LANGUAGES } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';
import { usePortfolioData } from '../context/PortfolioContext';
import { PauleneRetroResumeCard } from './PauleneRetroResumeCard';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const { data } = usePortfolioData();
  const [layoutMode, setLayoutMode] = useState<'retro' | 'glass'>('retro');

  if (!isOpen) return null;

  const headerData = data.header || {};
  const aboutData = data.about || {};
  const educationList = (data.education && data.education.length > 0) ? data.education : EDUCATION_ITEMS;
  const languagesList = (data.languages && data.languages.length > 0) ? data.languages : LANGUAGES;
  const caseStudiesList = (data.caseStudies && data.caseStudies.length > 0) ? data.caseStudies : CASE_STUDIES;

  const resumeUrl = aboutData.resumeUrl && aboutData.resumeUrl !== '#' ? aboutData.resumeUrl : null;

  const handlePrint = () => {
    soundFx.playChime();
    window.print();
  };

  const handleDownloadResumeFile = () => {
    if (!resumeUrl) return;
    soundFx.playChime();
    if (resumeUrl.startsWith('data:')) {
      const a = document.createElement('a');
      a.href = resumeUrl;
      a.download = `${(headerData.name || 'Mitchella_Agina').replace(/\s+/g, '_')}_Resume.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } else {
      window.open(resumeUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-[#0c120d]/85 backdrop-blur-2xl overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-5xl my-4 sm:my-8 bg-[#16221A] border border-[#E06D91]/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        >
          {/* Header */}
          <div className="sticky top-0 z-30 px-4 sm:px-6 py-3.5 bg-[#121814]/95 backdrop-blur-xl border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#E06D91]" />
                <h2 className="text-base sm:text-lg font-bold text-[#F4F0EA] font-syne">
                  {headerData.name || MITCHELLA_INFO.name} — Resume
                </h2>
              </div>

              {/* View Switcher Tabs */}
              <div className="hidden sm:flex items-center bg-[#1E2E23] p-0.5 rounded-full border border-white/10 text-xs">
                <button
                  onClick={() => {
                    soundFx.playPop(500);
                    setLayoutMode('retro');
                  }}
                  className={`px-3 py-1 rounded-full font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                    layoutMode === 'retro' 
                      ? 'bg-[#E06D91] text-white font-bold shadow-sm' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span>🌸 Retro Pastel Y2K</span>
                </button>
                <button
                  onClick={() => {
                    soundFx.playPop(550);
                    setLayoutMode('glass');
                  }}
                  className={`px-3 py-1 rounded-full font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                    layoutMode === 'glass' 
                      ? 'bg-[#E06D91] text-white font-bold shadow-sm' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span>💎 Liquid Glass</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {resumeUrl && (
                <button
                  onClick={handleDownloadResumeFile}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E06D91] hover:bg-[#c54e74] text-white font-syne font-bold text-xs uppercase tracking-wider cursor-pointer transition-colors shadow-md"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download Uploaded Resume</span>
                </button>
              )}
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E06D91] hover:bg-[#c54e74] text-white font-syne font-bold text-xs uppercase tracking-wider cursor-pointer transition-colors shadow-md"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Print / Save PDF</span>
              </button>
              <button
                onClick={() => {
                  soundFx.playPop(400);
                  onClose();
                }}
                className="p-1.5 rounded-xl bg-[#121814] border border-white/10 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Body Content Switcher */}
          <div className="overflow-y-auto flex-1 p-2 sm:p-6">
            
            {layoutMode === 'retro' ? (
              /* RETRO PASTEL SHERBET VIEW */
              <div className="max-w-4xl mx-auto py-2">
                <PauleneRetroResumeCard />
              </div>
            ) : (
              /* EXECUTIVE LIQUID GLASS VIEW */
              <div className="p-6 sm:p-10 space-y-8 text-slate-300 text-xs sm:text-sm leading-relaxed max-w-4xl mx-auto liquid-glass rounded-3xl border border-white/10">
                
                {/* Header Identity */}
                <div className="border-b border-white/10 pb-6 space-y-2">
                  <h1 className="text-3xl font-extrabold text-[#F4F0EA] font-syne tracking-tight">
                    {headerData.name || MITCHELLA_INFO.name}
                  </h1>
                  <div className="text-[#E06D91] font-mono font-bold text-sm">
                    {headerData.tagline || MITCHELLA_INFO.title}
                  </div>
                  <div className="text-xs text-slate-400 flex flex-wrap gap-4 font-mono pt-1">
                    {(aboutData.location || MITCHELLA_INFO.location) && <span>📍 {aboutData.location || MITCHELLA_INFO.location}</span>}
                    {(aboutData.email || MITCHELLA_INFO.email) && <span>✉️ {aboutData.email || MITCHELLA_INFO.email}</span>}
                    {(aboutData.whatsappUrl || MITCHELLA_INFO.whatsapp) && <span>💬 WhatsApp: {aboutData.whatsappUrl || MITCHELLA_INFO.whatsapp}</span>}
                    {(aboutData.availability || MITCHELLA_INFO.availability) && <span>🟢 {aboutData.availability || MITCHELLA_INFO.availability}</span>}
                  </div>
                </div>

                {/* Summary */}
                <div className="space-y-2">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#E06D91] flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4" /> Professional Summary
                  </h3>
                  <p className="text-slate-300 leading-relaxed whitespace-pre-line">
                    {aboutData.bioParagraph || "UX/UI Designer & Creative Developer with dual-discipline experience. Proven track record of designing high-converting SaaS interfaces, establishing enterprise design systems, and building production React + TypeScript web applications."}
                  </p>
                </div>

                {/* Core Competencies */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4 rounded-2xl bg-[#121814] border border-white/10">
                  <div className="space-y-2">
                    <div className="font-bold text-[#E06D91] font-mono flex items-center gap-1.5 text-xs">
                      <Palette className="w-4 h-4" /> Product & UX Design Mastery
                    </div>
                    <ul className="space-y-1 text-xs text-slate-300">
                      <li>• UX Research & Empathy Mapping</li>
                      <li>• Figma Design Tokens & Dark/Light Variables</li>
                      <li>• CRO Funnel Architecture & A/B Testing</li>
                      <li>• WCAG AAA Accessibility Standards</li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <div className="font-bold text-[#E06D91] font-mono flex items-center gap-1.5 text-xs">
                      <Code2 className="w-4 h-4" /> Frontend & Creative Engineering
                    </div>
                    <ul className="space-y-1 text-xs text-slate-300">
                      <li>• React 19, TypeScript, Next.js / Vite</li>
                      <li>• Tailwind CSS v4, Motion/React Animation</li>
                      <li>• WebGL / Three.js 3D Graphics Shaders</li>
                      <li>• Web Workers & 99+ Lighthouse Optimization</li>
                    </ul>
                  </div>
                </div>

                {/* Education & Background */}
                <div className="space-y-3">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#E06D91] flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4" /> Education & Specializations
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {educationList.map((edu, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-[#121814]/60 border border-white/10 space-y-1">
                        <div className="flex items-center justify-between font-mono text-[#E06D91] font-bold text-xs">
                          <span>{edu.year}</span>
                          <span>{edu.institution}</span>
                        </div>
                        <div className="font-bold text-xs text-[#F4F0EA]">
                          {edu.degree}
                        </div>
                        <p className="text-xs text-slate-400">
                          {edu.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Languages */}
                <div className="space-y-3">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#E06D91] flex items-center gap-1.5">
                    Languages Spoken
                  </h3>
                  <div className="flex flex-wrap gap-3 text-xs font-mono">
                    {languagesList.map((lang) => (
                      <div key={lang.name} className="px-4 py-2 rounded-xl bg-[#121814]/60 border border-white/10 flex items-center gap-2">
                        <span className="font-bold text-[#F4F0EA]">{lang.name}</span>
                        <span className="text-slate-400">({lang.level})</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Work Highlights */}
                <div className="space-y-4">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#E06D91] flex items-center gap-1.5">
                    <Award className="w-4 h-4" /> Key Case Study Achievements
                  </h3>
                  <div className="space-y-4">
                    {caseStudiesList.slice(0, 3).map((cs) => (
                      <div key={cs.id} className="p-4 rounded-xl bg-[#121814]/60 border border-white/10 space-y-1">
                        <div className="flex justify-between items-center text-xs font-bold text-[#F4F0EA]">
                          <span>{cs.title} — {cs.role}</span>
                          <span className="font-mono text-[#E06D91]">{cs.category} • {cs.year}</span>
                        </div>
                        <p className="text-xs text-slate-400">{cs.problem}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

          </div>

          {/* Footer */}
          <div className="px-6 py-3.5 bg-[#121814] border-t border-white/10 flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>{headerData.name || MITCHELLA_INFO.name} • Career Profile</span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-full bg-[#E06D91] text-white font-syne font-bold cursor-pointer uppercase text-xs hover:bg-[#c54e74] transition-colors"
            >
              Close
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};

