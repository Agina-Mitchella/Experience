import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sliders, Sparkles, Volume2, Grid, Check, RefreshCw, Palette } from 'lucide-react';
import { PaletteOption } from '../types';
import { soundFx } from '../utils/soundEffects';

interface InteractivePlaygroundProps {
  palettes: PaletteOption[];
  activePalette: PaletteOption;
  onSelectPalette: (palette: PaletteOption) => void;
}

export const InteractivePlayground: React.FC<InteractivePlaygroundProps> = ({
  palettes,
  activePalette,
  onSelectPalette
}) => {
  const [springSpeed, setSpringSpeed] = useState<number>(0.4);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [activeCardTab, setActiveCardTab] = useState<'ui' | 'code' | 'brand'>('ui');

  return (
    <section id="playground" className="py-20 px-4 sm:px-8 bg-slate-950/80 border-y border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono uppercase tracking-wider">
            <Sliders className="w-3.5 h-3.5" />
            <span>Interactive Conversion Engine</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 font-display tracking-tight">
            Conversion-Optimized Design System
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Test Mitchella's high-fidelity design system tokens, color theme presets, and fluid spring physics live.
          </p>
        </div>

        {/* Playground Workbench Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-2xl">
            
            {/* Palette Selectors */}
            <div className="space-y-3">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center justify-between">
                <span>1. Conversion Theme Tokens</span>
                <Palette className="w-3.5 h-3.5" />
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {palettes.map((p) => {
                  const isActive = activePalette.id === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => {
                        soundFx.playChime();
                        onSelectPalette(p);
                      }}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer space-y-1.5 ${
                        isActive
                          ? 'bg-indigo-950/50 border-indigo-500 text-white shadow-lg'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="w-4 h-4 rounded-full border border-white/20 shadow-sm" style={{ backgroundColor: p.primaryHex }} />
                        {isActive && <Check className="w-3.5 h-3.5 text-indigo-400" />}
                      </div>
                      <div className="text-xs font-bold text-slate-200">{p.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono leading-none">{p.badge}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Motion Spring Physics Slider */}
            <div className="space-y-3 pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold uppercase tracking-wider text-emerald-400">2. Interactive Response Speed</span>
                <span className="text-slate-300 font-bold">{springSpeed}s</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.8"
                step="0.05"
                value={springSpeed}
                onChange={(e) => {
                  soundFx.playPop(400 + Number(e.target.value) * 500);
                  setSpringSpeed(Number(e.target.value));
                }}
                className="w-full accent-indigo-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500">
                <span>Snappy (0.1s)</span>
                <span>Fluid (0.4s)</span>
                <span>Whimsical (0.8s)</span>
              </div>
            </div>

            {/* Toggles */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">
                3. Pixel Grid Overlay
              </span>
              <button
                onClick={() => {
                  soundFx.playPop(600);
                  setShowGrid(!showGrid);
                }}
                className={`p-2 rounded-xl border text-xs font-mono transition-colors cursor-pointer ${
                  showGrid ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
            </div>

            {/* Test Synthesizer Button */}
            <div className="pt-4 border-t border-slate-800">
              <button
                onClick={() => soundFx.playChime()}
                className="w-full py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-mono text-amber-300 flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Volume2 className="w-4 h-4 text-amber-400" />
                <span>Test Web Audio Synthesizer Chime</span>
              </button>
            </div>

          </div>

          {/* Live Preview Column */}
          <div className="lg:col-span-7 relative p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6 overflow-hidden">
            
            {/* Optional Grid Background */}
            {showGrid && (
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
            )}

            <div className="relative z-10 flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="text-xs font-mono text-indigo-400 font-bold uppercase">
                  Live React Component Preview
                </div>
                <div className="text-sm font-bold text-slate-100">
                  {activePalette.name} Design System Token State
                </div>
              </div>

              {/* Card Tabs */}
              <div className="flex gap-1 p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs">
                {(['ui', 'code', 'brand'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveCardTab(t)}
                    className={`px-3 py-1 rounded-lg uppercase font-mono text-[10px] transition-colors cursor-pointer ${
                      activeCardTab === t ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Animated Card Body */}
            <motion.div
              layout
              transition={{ duration: springSpeed, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 p-6 rounded-2xl border space-y-5 shadow-xl transition-colors"
              style={{
                backgroundColor: activePalette.cardBgHex,
                borderColor: `${activePalette.primaryHex}40`
              }}
            >
              {activeCardTab === 'ui' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-mono font-bold"
                      style={{ backgroundColor: `${activePalette.primaryHex}20`, color: activePalette.primaryHex }}
                    >
                      {activePalette.badge}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      Spring: {springSpeed}s
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-100 font-display">
                    High-Converting UX Card Pattern
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activePalette.description}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-2">
                    <button
                      onClick={() => soundFx.playPop(700)}
                      className="px-4 py-2 rounded-xl text-xs font-bold font-mono text-white transition-transform hover:scale-105 cursor-pointer shadow-md"
                      style={{ backgroundColor: activePalette.primaryHex }}
                    >
                      Primary Action Token
                    </button>
                    <button
                      onClick={() => soundFx.playPop(500)}
                      className="px-4 py-2 rounded-xl text-xs font-bold font-mono border transition-transform hover:scale-105 cursor-pointer"
                      style={{ borderColor: activePalette.accentHex, color: activePalette.accentHex }}
                    >
                      Accent Token
                    </button>
                  </div>
                </div>
              )}

              {activeCardTab === 'code' && (
                <div className="space-y-2">
                  <div className="text-xs font-mono text-emerald-400">
                    // Generated Tailwind Tokens
                  </div>
                  <pre className="p-3 rounded-xl bg-slate-950 text-xs font-mono text-slate-300 overflow-x-auto">
{`/* Design Tokens: ${activePalette.name} */
--color-primary: ${activePalette.primaryHex};
--color-accent: ${activePalette.accentHex};
--bg-canvas: ${activePalette.bgHex};
--transition-spring: ${springSpeed}s cubic-bezier(0.16, 1, 0.3, 1);`}
                  </pre>
                </div>
              )}

              {activeCardTab === 'brand' && (
                <div className="space-y-3 text-xs text-slate-300">
                  <div className="font-bold text-slate-100">Brand Values & Psychological Impact:</div>
                  <p>{activePalette.description}</p>
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px]">
                    Mitchella Agina applies color psychology to lower bounce rates and guide user focus to primary CTA conversion buttons.
                  </div>
                </div>
              )}

            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
};
