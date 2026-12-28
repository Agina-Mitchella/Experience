import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Palette, Code2 } from 'lucide-react';
import { LensMode } from '../types';
import { soundFx } from '../utils/soundEffects';

interface LensSwitcherProps {
  currentLens: LensMode;
  onLensChange: (lens: LensMode) => void;
  compact?: boolean;
}

export const LensSwitcher: React.FC<LensSwitcherProps> = ({ currentLens, onLensChange, compact = false }) => {
  const options: { id: LensMode; label: string; icon: React.ReactNode; color: string; desc: string }[] = [
    {
      id: 'fused',
      label: 'Full-Stack Execution',
      icon: <Sparkles className="w-4 h-4 text-amber-400" />,
      color: 'from-amber-500/20 to-indigo-500/20 border-amber-500/40 text-amber-300',
      desc: 'End-to-End Product Design + Engineering'
    },
    {
      id: 'design',
      label: 'Conversion UX',
      icon: <Palette className="w-4 h-4 text-rose-400" />,
      color: 'from-rose-500/20 to-pink-500/20 border-rose-500/40 text-rose-300',
      desc: 'UX Research, Design Systems & High Conversion Flows'
    },
    {
      id: 'engineering',
      label: 'High-Perf Code',
      icon: <Code2 className="w-4 h-4 text-emerald-400" />,
      color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/40 text-emerald-300',
      desc: 'React 19, TypeScript, 99+ Lighthouse Velocity'
    },
  ];

  const handleSelect = (lens: LensMode) => {
    soundFx.playPop(lens === 'fused' ? 600 : lens === 'design' ? 500 : 700);
    onLensChange(lens);
  };

  return (
    <div className={`relative inline-flex items-center p-1 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md shadow-2xl ${compact ? 'text-xs' : 'text-sm'}`}>
      {options.map((opt) => {
        const isActive = currentLens === opt.id;
        return (
          <button
            key={opt.id}
            id={`lens-btn-${opt.id}`}
            onClick={() => handleSelect(opt.id)}
            className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl transition-colors font-medium z-10 cursor-pointer ${
              isActive ? 'text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
            }`}
            title={opt.desc}
          >
            {isActive && (
              <motion.div
                layoutId="activeLensBg"
                className={`absolute inset-0 rounded-xl bg-gradient-to-r ${opt.color} border shadow-lg`}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{opt.icon}</span>
            <span className="relative z-10 hidden sm:inline">{opt.label}</span>
            <span className="relative z-10 sm:hidden">{opt.label.split(' ')[0]}</span>
          </button>
        );
      })}
    </div>
  );
};
