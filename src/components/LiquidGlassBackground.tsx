import React from 'react';
import { motion } from 'motion/react';

export const LiquidGlassBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Liquid Organic Gradient Orbs */}
      <motion.div
        animate={{
          x: [0, 60, -40, 0],
          y: [0, -50, 40, 0],
          scale: [1, 1.15, 0.9, 1],
          rotate: [0, 45, -30, 0],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-radial from-[#E06D91]/18 via-[#31573c]/30 to-transparent blur-[120px]"
      />

      <motion.div
        animate={{
          x: [0, -70, 50, 0],
          y: [0, 60, -40, 0],
          scale: [1, 1.2, 0.95, 1],
          rotate: [0, -60, 40, 0],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[35%] -right-40 w-[650px] h-[650px] rounded-full bg-radial from-[#1b432a]/40 via-[#CF6E87]/15 to-transparent blur-[140px]"
      />

      <motion.div
        animate={{
          x: [0, 50, -50, 0],
          y: [0, 50, -60, 0],
          scale: [1, 1.1, 0.85, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-[-10%] left-[20%] w-[700px] h-[700px] rounded-full bg-radial from-[#E06D91]/12 via-[#182c1e]/40 to-transparent blur-[150px]"
      />

      {/* Fluid Caustics Grid Mesh Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }}
      />
    </div>
  );
};
