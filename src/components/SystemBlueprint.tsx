import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Network, Cpu, Layers, Palette, Code2, Zap, ArrowRight, ShieldCheck, CheckCircle2, Sparkles, Sliders, Database, Eye } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface SystemNode {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  category: 'Research' | 'Design Token' | 'Engine' | 'Growth';
  status: 'Live Active' | 'Verified' | 'Optimized';
  inputs: string[];
  outputs: string[];
  metrics: { label: string; val: string }[];
}

const SYSTEM_NODES: SystemNode[] = [
  {
    id: 'node-1',
    number: '01',
    title: 'User Psychology & Research',
    subtitle: 'Quantitative user journey mapping & friction audit',
    icon: <Eye className="w-5 h-5 text-emerald-400" />,
    category: 'Research',
    status: 'Verified',
    inputs: ['User Analytics', 'Friction Points', 'Conversion Leaks'],
    outputs: ['User Personas', 'Wireframe Flow Maps'],
    metrics: [{ label: 'Friction Reduction', val: '-84%' }]
  },
  {
    id: 'node-2',
    number: '02',
    title: 'Figma Design System Engine',
    subtitle: 'Atomic design tokens, dark/light modes & glass surfaces',
    icon: <Palette className="w-5 h-5 text-purple-400" />,
    category: 'Design Token',
    status: 'Live Active',
    inputs: ['Brand Guidelines', 'Typography Scales', 'Color Hues'],
    outputs: ['Tailwind Tokens', 'Reusable Components'],
    metrics: [{ label: 'Handoff Speed', val: '2x' }]
  },
  {
    id: 'node-3',
    number: '03',
    title: 'React 19 + TypeScript Engine',
    subtitle: 'Production code, sub-100ms API routes & sound FX',
    icon: <Code2 className="w-5 h-5 text-teal-400" />,
    category: 'Engine',
    status: 'Optimized',
    inputs: ['Tailwind Tokens', 'Figma Specs', 'API Endpoints'],
    outputs: ['Production Web App', 'Lighthouse 99/100'],
    metrics: [{ label: 'Render Speed', val: '<40ms' }]
  },
  {
    id: 'node-4',
    number: '04',
    title: 'CRO & Revenue Scale',
    subtitle: 'A/B testing, user conversion tracking & growth metrics',
    icon: <Zap className="w-5 h-5 text-amber-400" />,
    category: 'Growth',
    status: 'Verified',
    inputs: ['User Feedback', 'Live Funnels', 'Heatmaps'],
    outputs: ['+118% Growth', 'Increased LTV'],
    metrics: [{ label: 'Trial Conversions', val: '+118%' }]
  }
];

export const SystemBlueprint: React.FC = () => {
  const [activeNodeId, setActiveNodeId] = useState<string>('node-2');
  const [selectedFlowView, setSelectedFlowView] = useState<'diagram' | 'pipeline'>('diagram');

  const activeNode = SYSTEM_NODES.find((n) => n.id === activeNodeId) || SYSTEM_NODES[1];

  return (
    <section id="system-blueprint" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto space-y-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-6">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-xl bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-mono uppercase tracking-widest font-bold">
            <Network className="w-3.5 h-3.5" />
            <span>Interactive Systems Architecture</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-100 font-display tracking-tight">
            End-to-End Product Design & Code Pipeline
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Interactive system node diagram showing how research, design tokens, React 19 architecture, and CRO analytics connect in real-time.
          </p>
        </div>

        {/* Pipeline / Diagram Switcher */}
        <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-white/10 text-xs font-mono">
          <button
            onClick={() => {
              soundFx.playPop(500);
              setSelectedFlowView('diagram');
            }}
            className={`px-4 py-2 rounded-xl uppercase font-bold tracking-wider transition-all cursor-pointer ${
              selectedFlowView === 'diagram'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            System Nodes
          </button>
          <button
            onClick={() => {
              soundFx.playPop(600);
              setSelectedFlowView('pipeline');
            }}
            className={`px-4 py-2 rounded-xl uppercase font-bold tracking-wider transition-all cursor-pointer ${
              selectedFlowView === 'pipeline'
                ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Data Pipeline
          </button>
        </div>
      </div>

      {/* Visual System Blueprint Diagram View */}
      {selectedFlowView === 'diagram' ? (
        <div className="space-y-8">
          
          {/* Interactive Node Map */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
            
            {SYSTEM_NODES.map((node, idx) => {
              const isActive = node.id === activeNodeId;
              return (
                <button
                  key={node.id}
                  onClick={() => {
                    soundFx.playPop(400 + idx * 100);
                    setActiveNodeId(node.id);
                  }}
                  className={`p-5 rounded-3xl text-left border transition-all cursor-pointer flex flex-col justify-between space-y-4 relative overflow-hidden ${
                    isActive
                      ? 'backdrop-blur-2xl bg-white/10 border-emerald-400/60 shadow-2xl shadow-emerald-500/15 scale-[1.02] z-10'
                      : 'backdrop-blur-md bg-white/5 border-white/10 text-slate-400 hover:text-slate-200 hover:border-white/20'
                  }`}
                >
                  {/* Top Node Indicator Header */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-emerald-400">
                      NODE {node.number}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase ${
                      isActive ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30' : 'bg-slate-900 text-slate-500'
                    }`}>
                      {node.status}
                    </span>
                  </div>

                  {/* Node Icon & Title */}
                  <div className="space-y-2">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                      isActive ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-300' : 'bg-slate-900 text-slate-400'
                    }`}>
                      {node.icon}
                    </div>
                    <div className="font-bold text-sm text-slate-100 font-display">
                      {node.title}
                    </div>
                    <div className="text-[11px] text-slate-400 line-clamp-1">
                      {node.subtitle}
                    </div>
                  </div>

                  {/* Key Metric Badge */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400 text-[10px]">{node.metrics[0].label}:</span>
                    <span className="text-emerald-300 font-extrabold">{node.metrics[0].val}</span>
                  </div>
                </button>
              );
            })}

          </div>

          {/* Active Node Detail Visual Canvas */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="p-6 sm:p-8 rounded-3xl backdrop-blur-2xl bg-slate-950/90 border border-white/15 shadow-2xl relative overflow-hidden grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              
              {/* Column 1: Node Inputs */}
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-white/10 space-y-3">
                <div className="text-xs font-mono font-bold text-purple-300 uppercase tracking-wider flex items-center justify-between">
                  <span>1. Node Inputs</span>
                  <Sliders className="w-3.5 h-3.5" />
                </div>
                <div className="space-y-2">
                  {activeNode.inputs.map((inp, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-slate-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                      <span>{inp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 2: System Processing Core */}
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-emerald-500/30 space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="text-xs font-mono font-bold text-emerald-300 uppercase tracking-wider flex items-center justify-between">
                    <span>2. Active System Core</span>
                    <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <h4 className="text-lg font-bold text-white font-display">
                    {activeNode.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activeNode.subtitle}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-mono flex items-center justify-between">
                  <span>System Velocity:</span>
                  <span className="font-bold">{activeNode.metrics[0].val} Impact</span>
                </div>
              </div>

              {/* Column 3: Generated Deliverables & Outputs */}
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-white/10 space-y-3">
                <div className="text-xs font-mono font-bold text-teal-300 uppercase tracking-wider flex items-center justify-between">
                  <span>3. Production Deliverables</span>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div className="space-y-2">
                  {activeNode.outputs.map((out, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-slate-950 border border-teal-500/30 text-xs font-mono text-teal-200 flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                      <span>{out}</span>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

        </div>
      ) : (
        /* Data Pipeline Stream Visualization */
        <div className="p-8 rounded-3xl backdrop-blur-2xl bg-slate-950/90 border border-white/15 shadow-2xl space-y-6">
          <div className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
            Real-Time Data & Design Token Pipeline Stream
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="p-3 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-between text-slate-300">
              <span className="text-purple-400">[Figma API]</span>
              <span>Syncing Design Tokens (Colors, Typography, Shadows)</span>
              <span className="text-emerald-400">SUCCESS 200 OK</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-between text-slate-300">
              <span className="text-teal-400">[Tailwind CSS]</span>
              <span>Compiling CSS Utility Classes & Glassmorphism Rules</span>
              <span className="text-emerald-400">COMPILED 12ms</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-between text-slate-300">
              <span className="text-indigo-400">[React 19 Engine]</span>
              <span>Mounting Motion Animations & Audio Synthesizer</span>
              <span className="text-emerald-400">ACTIVE 60FPS</span>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
