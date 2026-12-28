import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Palette, Code2, ExternalLink, ArrowRight, Layers, CheckCircle2, Maximize2, ZoomIn, ZoomOut, Scan, Eye } from 'lucide-react';
import { CaseStudy, LensMode } from '../types';
import { soundFx } from '../utils/soundEffects';

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
  currentLens: LensMode;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  caseStudy,
  onClose,
  currentLens
}) => {
  if (!caseStudy) return null;

  const [activeTab, setActiveTab] = useState<'overview' | 'design' | 'engineering'>('overview');
  const [fitMode, setFitMode] = useState<'contain' | 'cover'>(() => 
    caseStudy.imageFit === 'contain' ? 'contain' : 'cover'
  );
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxZoom, setLightboxZoom] = useState(1);

  const isRequestLink = Boolean(
    caseStudy.isRequestOnly ||
    caseStudy.requestUrl ||
    caseStudy.title?.toLowerCase().includes('monsiel') ||
    caseStudy.title?.toLowerCase().includes('worklin') ||
    caseStudy.client?.toLowerCase().includes('monsiel') ||
    caseStudy.client?.toLowerCase().includes('worklin')
  );

  const projectLink = isRequestLink
    ? (caseStudy.requestUrl || "#contact")
    : (caseStudy.projectUrl || caseStudy.liveUrl || caseStudy.prototypeUrl || caseStudy.figmaUrl || caseStudy.githubUrl || "https://www.linkedin.com/in/mitchella-agina/");

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (projectLink.startsWith('#')) {
      e.preventDefault();
      onClose();
      setTimeout(() => {
        const targetEl = document.querySelector(projectLink);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.location.hash = projectLink;
        }
      }, 150);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#121814]/80 backdrop-blur-xl">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-5xl my-8 bg-[#1A2C20] border border-[#E06D91]/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Top Bar Header */}
          <div className="sticky top-0 z-20 px-6 py-4 bg-[#121814] border-b border-white/10 backdrop-blur-md flex items-center justify-between gap-4">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#E06D91] font-bold">
                {caseStudy.client} • {caseStudy.year}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#F4F0EA] font-syne tracking-tight">
                {caseStudy.title}
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              {/* Corner External Link Button */}
              {projectLink && (
                <a
                  href={projectLink}
                  target={projectLink.startsWith('#') ? undefined : (projectLink.startsWith('mailto:') ? undefined : "_blank")}
                  rel="noreferrer"
                  onClick={handleLinkClick}
                  className="px-3.5 py-2 rounded-xl bg-[#E06D91] hover:bg-[#c54e74] text-white text-xs font-syne font-bold flex items-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer"
                  title={isRequestLink ? "Request Case Study Link" : "Open Link"}
                >
                  <span>{isRequestLink ? 'Request Link' : (caseStudy.projectUrl ? 'Live Project' : (caseStudy.prototypeUrl ? 'View' : (caseStudy.figmaUrl ? 'Figma File' : 'Visit Link')))}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              <button
                onClick={() => {
                  soundFx.playPop(400);
                  onClose();
                }}
                className="p-2 rounded-xl bg-[#1A2C20] border border-white/10 text-slate-300 hover:text-white hover:border-[#E06D91] transition-colors cursor-pointer"
                title="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Navigation Tabs */}
          <div className="px-6 py-2.5 bg-[#121814]/80 border-b border-white/10 flex flex-wrap gap-2 text-xs font-medium">
            {[
              { id: 'overview', label: 'Full Case Overview', icon: <Layers className="w-3.5 h-3.5" /> },
              { id: 'design', label: 'UX & Design Tokens', icon: <Palette className="w-3.5 h-3.5 text-[#E06D91]" /> },
              { id: 'engineering', label: 'Engineering Architecture', icon: <Code2 className="w-3.5 h-3.5 text-emerald-400" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  soundFx.playPop(600);
                  setActiveTab(tab.id as any);
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all cursor-pointer font-syne ${
                  activeTab === tab.id
                    ? 'bg-[#E06D91] text-white font-bold shadow-md'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Modal Content Scroll Area */}
          <div className="p-6 sm:p-8 space-y-8 overflow-y-auto flex-1 text-slate-300 text-sm leading-relaxed">
            
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                
                {/* Hero Banner Image with HD Smart Fitting & Crystal-Clear Presentation */}
                <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-[#121814] group/banner">
                  <div className="relative min-h-[260px] sm:min-h-[380px] max-h-[560px] w-full flex items-center justify-center overflow-hidden bg-[#121814]">
                    
                    {/* Subtle ambient blur background only when in contain mode */}
                    {fitMode === 'contain' && (
                      <img
                        src={caseStudy.heroImage}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover filter blur-lg opacity-25 scale-105 pointer-events-none"
                      />
                    )}

                    {/* Main High-Definition Image */}
                    <img
                      src={caseStudy.heroImage}
                      alt={caseStudy.title}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      decoding="async"
                      className={`relative z-10 w-full h-full max-h-[560px] transition-all duration-300 drop-shadow-2xl ${
                        fitMode === 'contain' 
                          ? 'object-contain p-2 sm:p-4' 
                          : `object-cover ${
                              caseStudy.imagePosition === 'center'
                                ? 'object-center'
                                : caseStudy.imagePosition === 'bottom'
                                ? 'object-bottom'
                                : 'object-top'
                            }`
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none opacity-30 z-10" />
                  </div>

                  {/* Top Right Action Controls: Lightbox Zoom + Fit Mode Toggle + External Link */}
                  <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
                    
                    {/* Fit / Fill Toggle */}
                    <button
                      type="button"
                      onClick={() => setFitMode(prev => prev === 'contain' ? 'cover' : 'contain')}
                      className="px-3 py-1.5 rounded-full bg-[#121814]/90 hover:bg-[#1f2d22] text-[#F4F0EA] text-[11px] font-mono border border-white/20 shadow-lg flex items-center gap-1.5 transition-all cursor-pointer"
                      title={fitMode === 'contain' ? "Switch to Edge-to-Edge Fill" : "Switch to 100% Complete Fit"}
                    >
                      <Scan className="w-3.5 h-3.5 text-[#E06D91]" />
                      <span className="hidden sm:inline">{fitMode === 'contain' ? 'Fit (100% Visible)' : 'Fill Card'}</span>
                    </button>

                    {/* Enlarge / Full HD Lightbox Button */}
                    <button
                      type="button"
                      onClick={() => {
                        setLightboxZoom(1);
                        setIsLightboxOpen(true);
                      }}
                      className="px-3 py-1.5 rounded-full bg-[#121814]/90 hover:bg-[#E06D91] text-[#F4F0EA] hover:text-white text-[11px] font-mono font-medium border border-white/20 hover:border-[#E06D91] shadow-lg flex items-center gap-1.5 transition-all cursor-pointer"
                      title="View Full Resolution High Definition Mockup"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">HD Lightbox</span>
                    </button>

                    {/* Corner Link overlay */}
                    {projectLink && (
                      <a
                        href={projectLink}
                        target={projectLink.startsWith('#') ? undefined : (projectLink.startsWith('mailto:') ? undefined : "_blank")}
                        rel="noreferrer"
                        onClick={handleLinkClick}
                        className="px-3 py-1.5 rounded-full bg-[#E06D91] hover:bg-[#c54e74] text-white text-[11px] font-mono font-bold shadow-lg flex items-center gap-1.5 transition-all cursor-pointer border border-[#E06D91]"
                      >
                        <span>{isRequestLink ? 'Request Link' : (caseStudy.projectUrl ? 'Live Project' : (caseStudy.prototypeUrl ? 'View' : 'Link'))}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 z-10">
                    <span className="px-3.5 py-1 rounded-full bg-[#E06D91] text-white font-syne text-xs font-bold shadow-lg">
                      Role: {caseStudy.role}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {Array.isArray(caseStudy.tags?.design) && caseStudy.tags.design.slice(0, 3).map((t, idx) => (
                        <span key={idx} className="px-2.5 py-0.5 rounded-md bg-[#121814]/90 text-[#F4F0EA] text-[10px] font-mono border border-white/15 backdrop-blur-md">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Problem Statement & User Research */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-2xl bg-[#121814]/60 border border-white/10 space-y-3">
                    <h3 className="text-base font-bold text-[#F4F0EA] font-syne flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#E06D91]" />
                      The Problem & Friction Points
                    </h3>
                    <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">
                      {caseStudy.problem}
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#121814]/60 border border-white/10 space-y-3">
                    <h3 className="text-base font-bold text-[#F4F0EA] font-syne flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#E06D91]" />
                      UX Research & Insights
                    </h3>
                    <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">
                      {caseStudy.userResearch}
                    </p>
                  </div>
                </div>

                {/* Design Solution & Engineering Architecture */}
                <div className="p-6 rounded-2xl bg-[#213628] border border-[#E06D91]/30 space-y-4">
                  <h3 className="text-lg font-extrabold text-[#F4F0EA] font-syne">
                    The Fused Design + Code Solution
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
                    <div className="space-y-2">
                      <div className="font-semibold text-[#E06D91] font-syne flex items-center gap-1.5">
                        <Palette className="w-4 h-4" /> Design System & UX
                      </div>
                      <p className="text-slate-200">{caseStudy.designSolution}</p>
                    </div>

                    <div className="space-y-2">
                      <div className="font-semibold text-[#E06D91] font-syne flex items-center gap-1.5">
                        <Code2 className="w-4 h-4" /> Frontend Architecture
                      </div>
                      <p className="text-slate-200">{caseStudy.engineeringArchitecture}</p>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* Design UX Tab */}
            {activeTab === 'design' && (
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-[#121814] border border-white/10 space-y-4">
                  <h3 className="text-lg font-bold text-[#F4F0EA] font-syne flex items-center gap-2">
                    <Palette className="w-5 h-5 text-[#E06D91]" />
                    Design System & UX Highlights
                  </h3>
                  <ul className="space-y-3">
                    {caseStudy.designHighlights?.map((dh, i) => (
                      <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-[#E06D91] shrink-0 mt-0.5" />
                        <span>{dh}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-[#121814] border border-white/10 space-y-3">
                  <div className="text-xs font-mono text-[#E06D91] uppercase tracking-wider font-bold">
                    Applied Figma Tokens
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {Array.isArray(caseStudy.tags?.design) && caseStudy.tags.design.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-lg bg-[#E06D91]/15 border border-[#E06D91]/30 text-[#E06D91] text-xs font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Engineering Tab */}
            {activeTab === 'engineering' && (
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-[#121814] border border-white/10 space-y-4">
                  <h3 className="text-lg font-bold text-[#F4F0EA] font-syne flex items-center gap-2">
                    <Code2 className="w-5 h-5 text-emerald-400" />
                    Engineering Architecture Highlights
                  </h3>
                  <ul className="space-y-3">
                    {caseStudy.engineeringHighlights?.map((eh, i) => (
                      <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{eh}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {caseStudy.codeSnippet && (
                  <div className="p-6 rounded-2xl bg-[#121814] border border-white/10 space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-emerald-400 font-bold">
                      <span>{caseStudy.codeSnippet.title}</span>
                      <span className="uppercase text-slate-500">{caseStudy.codeSnippet.language}</span>
                    </div>
                    <pre className="p-4 rounded-xl bg-black/50 overflow-x-auto text-xs font-mono text-slate-300 leading-relaxed">
                      <code>{caseStudy.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}
              </div>
            )}

          </div>

          {/* Modal Footer */}
          <div className="px-6 py-4 bg-[#121814] border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
              <span>Mitchella Agina • Case Study</span>
              {projectLink && (
                <a
                  href={projectLink}
                  target={projectLink.startsWith('#') ? undefined : (projectLink.startsWith('mailto:') ? undefined : "_blank")}
                  rel="noreferrer"
                  onClick={handleLinkClick}
                  className="text-[#E06D91] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>{isRequestLink ? 'Request Case Study Access' : 'Open Resource'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="px-5 py-2 rounded-full bg-[#E06D91] hover:bg-[#c54e74] text-white text-xs font-syne font-bold uppercase tracking-wider cursor-pointer transition-colors"
            >
              Close Breakdown
            </button>
          </div>

        </motion.div>

        {/* High-Definition Lightbox Overlay with Zoom & Pan */}
        <AnimatePresence>
          {isLightboxOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] flex flex-col bg-black/95 backdrop-blur-2xl p-4 sm:p-6"
              onClick={() => setIsLightboxOpen(false)}
            >
              {/* Lightbox Header Bar */}
              <div 
                className="flex items-center justify-between gap-4 pb-4 border-b border-white/10 text-white z-20"
                onClick={(e) => e.stopPropagation()}
              >
                <div>
                  <h4 className="text-sm font-bold font-syne text-[#F4F0EA]">{caseStudy.title}</h4>
                  <p className="text-[11px] font-mono text-slate-400">High-Definition View • {caseStudy.client}</p>
                </div>

                {/* Zoom controls + Close */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setLightboxZoom(prev => Math.max(0.5, prev - 0.25))}
                    className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-mono transition-colors cursor-pointer"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>

                  <span className="text-xs font-mono text-[#E06D91] px-2 font-bold min-w-[50px] text-center">
                    {Math.round(lightboxZoom * 100)}%
                  </span>

                  <button
                    type="button"
                    onClick={() => setLightboxZoom(prev => Math.min(3, prev + 0.25))}
                    className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-mono transition-colors cursor-pointer"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setLightboxZoom(1)}
                    className="px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 text-xs font-mono transition-colors cursor-pointer"
                    title="Reset Zoom"
                  >
                    Reset
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(false)}
                    className="p-2 rounded-xl bg-rose-600/80 hover:bg-rose-600 text-white transition-colors cursor-pointer ml-2"
                    title="Close Lightbox"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Lightbox Image Container */}
              <div 
                className="flex-1 flex items-center justify-center overflow-auto p-4 select-none cursor-grab active:cursor-grabbing"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={caseStudy.heroImage}
                  alt={caseStudy.title}
                  referrerPolicy="no-referrer"
                  style={{ transform: `scale(${lightboxZoom})`, transition: 'transform 0.2s ease-out' }}
                  className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl shadow-2xl origin-center"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </AnimatePresence>
  );
};
