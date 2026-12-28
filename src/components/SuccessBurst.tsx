import React from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles } from 'lucide-react';

interface SuccessBurstProps {
  title: string;
  message: string;
  onAction?: () => void;
  actionLabel?: string;
}

const PARTICLES = Array.from({ length: 12 }).map((_, i) => {
  const angle = (i / 12) * Math.PI * 2;
  const distance = 50 + (i % 3) * 20;
  return {
    id: i,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    color: i % 3 === 0 ? '#E06D91' : i % 3 === 1 ? '#CF6E87' : '#34D399',
    size: 4 + (i % 3) * 3,
    delay: (i % 4) * 0.05,
  };
});

export const SuccessBurst: React.FC<SuccessBurstProps> = ({
  title,
  message,
  onAction,
  actionLabel = "Done"
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ type: "spring", stiffness: 350, damping: 22 }}
      className="p-8 rounded-3xl bg-[#121814] border border-[#E06D91]/50 text-center space-y-6 relative overflow-hidden shadow-2xl"
    >
      {/* Background Soft Glow Ring */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: [0.8, 1.4, 1.2], opacity: [0, 0.4, 0.2] }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute w-40 h-40 rounded-full bg-gradient-to-r from-[#E06D91]/30 to-[#CF6E87]/30 blur-2xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      />

      {/* Burst Icon Container */}
      <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
        {/* Outward Radiating Particles */}
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            initial={{ x: 0, y: 0, opacity: 1, scale: 0.2 }}
            animate={{ x: p.x, y: p.y, opacity: [1, 1, 0], scale: [0.2, 1.2, 0.5] }}
            transition={{
              duration: 0.8,
              delay: p.delay,
              ease: "easeOut",
            }}
            className="absolute rounded-full pointer-events-none"
            style={{
              backgroundColor: p.color,
              width: p.size,
              height: p.size,
            }}
          />
        ))}

        {/* Outer Spring Ring */}
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 18, delay: 0.1 }}
          className="w-16 h-16 rounded-2xl bg-[#213628] border-2 border-[#E06D91] flex items-center justify-center shadow-lg shadow-[#E06D91]/20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 15, delay: 0.2 }}
          >
            <Check className="w-8 h-8 text-[#E06D91] stroke-[3]" />
          </motion.div>
        </motion.div>

        {/* Sparkle Badges */}
        <motion.div
          initial={{ scale: 0, y: 10 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ delay: 0.35, type: "spring" }}
          className="absolute -top-1 -right-1 p-1 rounded-full bg-[#CF6E87] text-white shadow-md"
        >
          <Sparkles className="w-3.5 h-3.5" />
        </motion.div>
      </div>

      {/* Text Messages */}
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.4 }}
        className="space-y-2 relative z-10"
      >
        <h3 className="text-xl font-extrabold text-[#F4F0EA] font-syne tracking-tight">
          {title}
        </h3>
        <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
          {message}
        </p>
      </motion.div>

      {/* Optional Action Button */}
      {onAction && (
        <motion.button
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.4 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={onAction}
          className="w-full py-3.5 px-6 rounded-full bg-[#E06D91] hover:bg-[#c54e74] text-white font-syne font-bold text-xs uppercase tracking-wider shadow-lg cursor-pointer transition-colors relative z-10"
        >
          {actionLabel}
        </motion.button>
      )}
    </motion.div>
  );
};
