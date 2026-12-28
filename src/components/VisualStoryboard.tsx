import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Film, Play, Sparkles, Layers, Palette, Code2, TrendingUp, Sliders, CheckCircle2, ChevronRight, ChevronLeft, Layout, Cpu, ArrowRight, Eye } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface StoryboardScene {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  accentColor: string;
  badge: string;
  visualType: 'wireframe' | 'tokens' | 'architecture' | 'cro_impact';
}

const STORYBOARD_SCENES: StoryboardScene[] = [
  {
    id: 'wireframe',
    stepNumber: 'FRAME 01',
    title: 'The Design Vision & Wireframing',
    subtitle: 'Translating ambiguous product ideas into crisp, high-fidelity Figma component prototypes.',
    icon: <Layout className="w-5 h-5 text-[#E06D91]" />,
    accentColor: 'from-[#E06D91]/20 to-[#CF6E87]/10 border-[#E06D91]/30 text-[#E06D91]',
    badge: 'UX & Figma Wireframing',
    visualType: 'wireframe'
  },
  {
    id: 'tokens',
    stepNumber: 'FRAME 02',
    title: 'Design Tokens & Design Systems',
    subtitle: 'Building atomic token variables, dark/light themes, and custom brand design systems.',
    icon: <Palette className="w-5 h-5 text-[#E06D91]" />,
    accentColor: 'from-[#E06D91]/20 to-[#213628]/10 border-[#E06D91]/30 text-[#E06D91]',
    badge: 'Design System Tokens',
    visualType: 'tokens'
  },
  {
    id: 'architecture',
    stepNumber: 'FRAME 03',
    title: 'Full-Stack React & AI Architecture',
    subtitle: 'Connecting React 19 UI states with TypeScript backend services & Gemini AI pipelines.',
    icon: <Cpu className="w-5 h-5 text-[#CF6E87]" />,
    accentColor: 'from-[#CF6E87]/20 to-[#E06D91]/10 border-[#CF6E87]/30 text-[#CF6E87]',
    badge: 'Full-Stack Code Graph',
    visualType: 'architecture'
  },
  {
    id: 'cro_impact',
    stepNumber: 'FRAME 04',
    title: 'Conversion Optimization & Scale',
    subtitle: 'A/B split testing, performance tuning to 99+ Lighthouse, and measuring business growth.',
    icon: <TrendingUp className="w-5 h-5 text-[#E06D91]" />,
    accentColor: 'from-[#E06D91]/20 to-emerald-500/10 border-[#E06D91]/30 text-[#E06D91]',
    badge: 'Uplift Analytics',
    visualType: 'cro_impact'
  }
];

export const VisualStoryboard: React.FC = () => {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [wireframeActiveTab, setWireframeActiveTab] = useState<'desktop' | 'mobile' | 'grid'>('desktop');
  const [activeTokenHue, setActiveTokenHue] = useState<string>('gold');
  const [croSplit, setCroSplit] = useState<number>(68);

  const currentScene = STORYBOARD_SCENES[activeSceneIndex];

  const handleNext = () => {
    soundFx.playChime();
    setActiveSceneIndex((prev) => (prev + 1) % STORYBOARD_SCENES.length);
  };

  const handlePrev = () => {
    soundFx.playPop(500);
    setActiveSceneIndex((prev) => (prev - 1 + STORYBOARD_SCENES.length) % STORYBOARD_SCENES.length);
  };

  return (
    <section id="visual-storyboard" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto space-y-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-6">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E06D91]/10 border border-[#E06D91]/30 text-[#E06D91] text-xs font-mono uppercase tracking-widest font-bold">
            <Film className="w-3.5 h-3.5" />
            <span>Visual Storyboard Walkthrough</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F4F0EA] font-syne tracking-tight">
            How Mitchella Agina Builds 0-to-1 Products
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm">
            Interactive graphic scenes illustrating the complete product creation lifecycle — from raw wireframe concept to scalable full-stack code and CRO metrics.
          </p>
        </div>

        {/* Storyboard Navigation Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrev}
            className="p-3 rounded-2xl bg-[#1A2C20] border border-white/10 text-slate-300 hover:text-white hover:border-[#E06D91] cursor-pointer transition-colors"
            title="Previous Frame"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="font-mono text-xs font-bold text-[#F4F0EA] px-3 py-1.5 rounded-xl bg-[#121814] border border-white/10">
            {activeSceneIndex + 1} / {STORYBOARD_SCENES.length}
          </div>

          <button
            onClick={handleNext}
            className="p-3 rounded-2xl bg-[#E06D91] text-white hover:bg-[#c54e74] cursor-pointer transition-colors"
            title="Next Frame"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Frame Scene Selector Filmstrip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {STORYBOARD_SCENES.map((scene, idx) => {
          const isActive = idx === activeSceneIndex;
          return (
            <button
              key={scene.id}
              onClick={() => {
                soundFx.playPop(500 + idx * 100);
                setActiveSceneIndex(idx);
              }}
              className={`p-4 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                isActive
                  ? 'bg-[#1A2C20] border-[#E06D91] shadow-xl text-white scale-[1.02]'
                  : 'bg-[#121814]/60 border-white/10 text-slate-400 hover:text-slate-200 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase font-bold tracking-wider text-slate-400">
                  {scene.stepNumber}
                </span>
                <div className={`p-1.5 rounded-xl ${isActive ? 'bg-[#E06D91] text-white' : 'bg-[#121814] text-slate-500'}`}>
                  {scene.icon}
                </div>
              </div>

              <div>
                <div className={`text-xs font-bold font-syne ${isActive ? 'text-[#F4F0EA]' : 'text-slate-300'}`}>
                  {scene.title}
                </div>
                <div className="text-[10px] text-slate-400 line-clamp-1 mt-0.5 font-mono">
                  {scene.badge}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Scene Canvas */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#1A2C20] border border-[#E06D91]/30 shadow-2xl relative overflow-hidden space-y-6">
        
        {/* Scene Title Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#E06D91]/10 border border-[#E06D91]/30 text-[#E06D91] font-mono text-xs font-bold">
              {currentScene.stepNumber}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#F4F0EA] font-syne">
              {currentScene.title}
            </h3>
          </div>

          <p className="text-xs text-slate-300 max-w-md">
            {currentScene.subtitle}
          </p>
        </div>

        {/* Dynamic Graphic Visual Content depending on activeScene */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="min-h-[380px]"
          >
            {/* FRAME 01: Interactive Wireframe Studio */}
            {currentScene.visualType === 'wireframe' && (
              <div className="space-y-4">
                {/* Mode Toggles */}
                <div className="flex items-center justify-between gap-4 bg-slate-900 p-2 rounded-2xl border border-white/10 text-xs">
                  <div className="flex items-center gap-2 font-mono text-slate-400 text-[11px]">
                    <Eye className="w-4 h-4 text-emerald-400" />
                    <span>Interactive Wireframe Mockup</span>
                  </div>
                  <div className="flex gap-2 font-mono">
                    {(['desktop', 'mobile', 'grid'] as const).map((view) => (
                      <button
                        key={view}
                        onClick={() => setWireframeActiveTab(view)}
                        className={`px-3 py-1 rounded-xl uppercase tracking-wider text-[10px] font-bold transition-all cursor-pointer ${
                          wireframeActiveTab === view ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {view}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Graphical Figma Artboard Simulation */}
                <div className="p-6 rounded-2xl border border-dashed border-emerald-500/30 bg-slate-900/60 relative overflow-hidden flex flex-col items-center justify-center min-h-[300px] space-y-6">
                  
                  {/* Figma Canvas Cursor Effect */}
                  <div className="absolute top-6 left-12 p-1.5 rounded-lg bg-emerald-500 text-slate-950 font-mono text-[9px] font-bold shadow-lg flex items-center gap-1 z-20">
                    <span className="w-2 h-2 rounded-full bg-slate-950 animate-ping" />
                    <span>Mitchella Agina (Editing Token)</span>
                  </div>

                  {wireframeActiveTab === 'desktop' && (
                    <div className="w-full max-w-2xl p-4 rounded-xl bg-slate-950 border border-white/15 shadow-2xl space-y-4">
                      <div className="flex items-center justify-between border-b border-white/10 pb-2">
                        <div className="flex gap-1.5">
                          <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                          <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                        </div>
                        <span className="text-[10px] font-mono text-slate-500">figma.com/file/mitchella-saas-wireframe</span>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div className="p-3 rounded-lg border border-indigo-500/30 bg-indigo-500/10 space-y-2">
                          <div className="h-3 w-16 bg-indigo-400/40 rounded" />
                          <div className="h-2 w-full bg-slate-800 rounded" />
                          <div className="h-2 w-3/4 bg-slate-800 rounded" />
                        </div>
                        <div className="p-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 space-y-2">
                          <div className="h-3 w-16 bg-emerald-400/40 rounded" />
                          <div className="h-2 w-full bg-slate-800 rounded" />
                          <div className="h-2 w-2/3 bg-slate-800 rounded" />
                        </div>
                        <div className="p-3 rounded-lg border border-purple-500/30 bg-purple-500/10 space-y-2">
                          <div className="h-3 w-16 bg-purple-400/40 rounded" />
                          <div className="h-2 w-full bg-slate-800 rounded" />
                          <div className="h-2 w-4/5 bg-slate-800 rounded" />
                        </div>
                      </div>
                    </div>
                  )}

                  {wireframeActiveTab === 'mobile' && (
                    <div className="w-56 p-4 rounded-3xl bg-slate-950 border-2 border-white/20 shadow-2xl space-y-3">
                      <div className="w-12 h-1.5 bg-slate-800 rounded-full mx-auto" />
                      <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[10px] text-emerald-300 font-mono">
                        Responsive Mobile Layout Wireframe
                      </div>
                      <div className="space-y-2">
                        <div className="h-10 rounded-xl bg-slate-900 border border-white/10" />
                        <div className="h-16 rounded-xl bg-slate-900 border border-white/10" />
                      </div>
                    </div>
                  )}

                  {wireframeActiveTab === 'grid' && (
                    <div className="grid grid-cols-4 gap-2 w-full max-w-lg">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="h-16 rounded-xl border border-dashed border-indigo-500/30 bg-indigo-500/5 flex items-center justify-center font-mono text-[9px] text-indigo-300">
                          Grid Cell {i + 1}
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              </div>
            )}

            {/* FRAME 02: Interactive Design Tokens & Frosted Glass */}
            {currentScene.visualType === 'tokens' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Left Token Palette Controls */}
                <div className="p-5 rounded-2xl bg-slate-900 border border-white/10 space-y-4">
                  <div className="text-xs font-bold font-mono text-purple-300 uppercase">
                    Select Active Theme Hue Accent
                  </div>

                  <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                    {[
                      { id: 'emerald', label: 'Emerald Mint', color: '#10b981' },
                      { id: 'purple', label: 'Violet Purple', color: '#a855f7' },
                      { id: 'cyan', label: 'Teal Cyan', color: '#06b6d4' }
                    ].map((hue) => (
                      <button
                        key={hue.id}
                        onClick={() => setActiveTokenHue(hue.id)}
                        className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 cursor-pointer transition-all ${
                          activeTokenHue === hue.id ? 'bg-white/10 border-white text-white font-bold' : 'bg-slate-950 border-white/10 text-slate-400'
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full shadow-lg" style={{ backgroundColor: hue.color }} />
                        <span className="text-[10px]">{hue.label}</span>
                      </button>
                    ))}
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-slate-300 space-y-1">
                    <div className="text-purple-400 font-bold">Design Token Output:</div>
                    <div className="text-[11px] text-slate-400">
                      --color-primary: {activeTokenHue === 'emerald' ? '#10b981' : activeTokenHue === 'purple' ? '#a855f7' : '#06b6d4'};
                    </div>
                    <div className="text-[11px] text-slate-400">
                      --backdrop-blur: 24px (Glassmorphism);
                    </div>
                  </div>
                </div>

                {/* Right Live Frosted Glass Preview Card */}
                <div className="p-6 rounded-3xl backdrop-blur-2xl bg-white/10 border border-white/20 shadow-2xl flex flex-col justify-between space-y-4 relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-500/30 rounded-full blur-2xl" />

                  <div className="space-y-2">
                    <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[10px] font-mono">
                      Frosted Glass Preview Card
                    </span>
                    <h4 className="text-xl font-bold text-white font-display">
                      Dynamic Token Rendering
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      All UI surfaces adapt seamlessly to token variables without hardcoded hex colors or layout reflows.
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/60 border border-white/10 flex items-center justify-between font-mono text-xs">
                    <span className="text-slate-400">Sample Button state:</span>
                    <button
                      className="px-4 py-1.5 rounded-xl font-bold text-slate-950 text-xs shadow-lg transition-all hover:scale-105"
                      style={{
                        backgroundColor: activeTokenHue === 'emerald' ? '#10b981' : activeTokenHue === 'purple' ? '#a855f7' : '#06b6d4'
                      }}
                    >
                      Active CTA
                    </button>
                  </div>
                </div>

              </div>
            )}

            {/* FRAME 03: Full-Stack React & AI Node Architecture */}
            {currentScene.visualType === 'architecture' && (
              <div className="space-y-4">
                <div className="p-6 rounded-2xl bg-slate-900 border border-white/10 space-y-6">
                  
                  <div className="text-xs font-mono font-bold text-indigo-300 uppercase tracking-wider">
                    Distributed Component & API Flow Architecture
                  </div>

                  {/* Graphic Node Graph Flow */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative">
                    
                    {/* Node 1: React 19 Frontend */}
                    <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/40 space-y-2 shadow-xl">
                      <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                        <Code2 className="w-4 h-4" />
                        <span>React 19 + Vite</span>
                      </div>
                      <p className="text-[11px] text-slate-400">
                        Client-side state, motion transitions & sound FX.
                      </p>
                      <div className="text-[9px] font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded">
                        PORT: 3000
                      </div>
                    </div>

                    {/* Connector Arrow */}
                    <div className="hidden sm:flex items-center justify-center">
                      <ArrowRight className="w-6 h-6 text-indigo-400 animate-pulse" />
                    </div>

                    {/* Node 2: Express Server & Gemini AI */}
                    <div className="p-4 rounded-2xl bg-slate-950 border border-purple-500/40 space-y-2 shadow-xl">
                      <div className="flex items-center gap-2 text-purple-400 font-bold text-xs">
                        <Cpu className="w-4 h-4" />
                        <span>Node Express + Gemini API</span>
                      </div>
                      <p className="text-[11px] text-slate-400">
                        Server-side API routes & AI Concierge streaming.
                      </p>
                      <div className="text-[9px] font-mono text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded">
                        /api/contact & /api/ai
                      </div>
                    </div>

                  </div>

                </div>
              </div>
            )}

            {/* FRAME 04: Conversion Optimization & Scale */}
            {currentScene.visualType === 'cro_impact' && (
              <div className="space-y-6">
                
                {/* Interactive CRO Split Slider */}
                <div className="p-6 rounded-2xl bg-slate-900 border border-white/10 space-y-4">
                  <div className="flex justify-between items-center text-xs font-mono font-bold">
                    <span className="text-teal-300">A/B Testing Conversion Uplift Simulator</span>
                    <span className="text-emerald-400 font-mono text-sm">+{croSplit}% Conversion Increase</span>
                  </div>

                  <input
                    type="range"
                    min="20"
                    max="150"
                    value={croSplit}
                    onChange={(e) => setCroSplit(Number(e.target.value))}
                    className="w-full accent-emerald-400 cursor-pointer"
                  />

                  {/* Graphical Bar Metrics */}
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="p-4 rounded-xl bg-slate-950 border border-red-500/20 space-y-2">
                      <div className="text-[10px] font-mono text-red-400 uppercase font-bold">Baseline Legacy App</div>
                      <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-red-500 w-1/3" />
                      </div>
                      <div className="text-[10px] text-slate-500">2.4% Signup Rate</div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 space-y-2">
                      <div className="text-[10px] font-mono text-emerald-400 uppercase font-bold">Mitchella Redesign</div>
                      <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-400 transition-all duration-300"
                          style={{ width: `${Math.min(100, 33 + croSplit / 2)}%` }}
                        />
                      </div>
                      <div className="text-[10px] text-emerald-300 font-bold">
                        {(2.4 * (1 + croSplit / 100)).toFixed(1)}% High-Converting Signup Rate
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            )}

          </motion.div>
        </AnimatePresence>

        {/* Storyboard Navigation Footer */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>Frame {activeSceneIndex + 1} of 4 • {currentScene.badge}</span>
          <button
            onClick={handleNext}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-emerald-50 text-slate-900 font-bold cursor-pointer transition-all shadow-md"
          >
            <span>Next Frame</span>
            <ChevronRight className="w-4 h-4 text-slate-800" />
          </button>
        </div>

      </div>

    </section>
  );
};
