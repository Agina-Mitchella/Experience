import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Zap, ShieldCheck, Cpu, ArrowUpRight, Check, X } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface ValuePropSectionProps {
  onOpenCalculator: () => void;
}

export const ValuePropSection: React.FC<ValuePropSectionProps> = ({ onOpenCalculator }) => {
  const comparisons = [
    {
      metric: "Designer-Developer Handoff",
      traditional: "Endless Figma spec translation, misaligned padding, broken animations",
      mitchella: "Zero friction. Direct 1-to-1 mapping from Figma tokens to React code",
      advantage: "Eliminates 100% of handoff bugs"
    },
    {
      metric: "Time to First User Prototype",
      traditional: "3 to 6 weeks across fragmented teams",
      mitchella: "1 to 2 weeks with interactive, production-ready React prototypes",
      advantage: "2x faster product launch"
    },
    {
      metric: "Conversion Rate Optimization (CRO)",
      traditional: "Designers make pretty UI; coders build static forms; drop-off goes unaddressed",
      mitchella: "Psychology-backed UX funnels, optimistic UI updates, and sub-100ms render speeds",
      advantage: "+118% average trial conversions"
    },
    {
      metric: "Design System Maintenance",
      traditional: "Figma libraries get outdated; code components drift from design guidelines",
      mitchella: "Single source of truth token pipeline synced between Figma and Tailwind CSS v4",
      advantage: "100% team system adoption"
    }
  ];

  return (
    <section id="why-hybrid" className="py-20 px-4 sm:px-8 relative border-y border-white/10">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-xl bg-indigo-500/10 border border-indigo-400/30 text-indigo-300 text-xs font-mono uppercase tracking-widest font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Fused Advantage</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 font-display tracking-tight">
            Why Top Product Teams Hire a Hybrid Designer-Engineer
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Eliminate the wall between design and engineering. Get pixel-perfect UX research, whimsical micro-interactions, and high-performance React architecture in one seamless workflow.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {comparisons.map((c, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="p-6 rounded-3xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-white/20 shadow-2xl transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-300">
                  {c.metric}
                </div>

                {/* Traditional Siloed */}
                <div className="p-3 rounded-2xl backdrop-blur-md bg-slate-950/40 border border-red-500/20 text-xs space-y-1">
                  <div className="flex items-center gap-1.5 text-red-400 font-semibold text-[11px]">
                    <X className="w-3.5 h-3.5" />
                    <span>Traditional Siloed Teams</span>
                  </div>
                  <p className="text-slate-400 leading-normal">{c.traditional}</p>
                </div>

                {/* Mitchella Approach */}
                <div className="p-3 rounded-2xl backdrop-blur-md bg-indigo-950/20 border border-emerald-400/30 text-xs space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[11px]">
                    <Check className="w-3.5 h-3.5" />
                    <span>Mitchella Agina Workflow</span>
                  </div>
                  <p className="text-slate-200 leading-normal font-medium">{c.mitchella}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center gap-1.5 text-amber-300 font-mono text-[11px] font-bold">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>{c.advantage}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Banner */}
        <div className="p-8 rounded-3xl backdrop-blur-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-bold text-slate-100">Ready to accelerate your product launch by 2x?</h3>
            <p className="text-sm text-slate-300">Calculate estimated scope, timeline, and ROI for your project instantly.</p>
          </div>
          <button
            onClick={() => {
              soundFx.playChime();
              onOpenCalculator();
            }}
            className="px-6 py-3.5 rounded-2xl bg-white hover:bg-indigo-50 text-slate-900 font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2 cursor-pointer transition-transform hover:scale-[1.03]"
          >
            <span>Launch Scope & ROI Estimator</span>
            <ArrowUpRight className="w-4 h-4 text-slate-800" />
          </button>
        </div>

      </div>
    </section>
  );
};
