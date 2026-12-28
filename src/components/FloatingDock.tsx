import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Bot } from 'lucide-react';
import { soundFx } from '../utils/soundEffects';

interface FloatingDockProps {
  onOpenAi: () => void;
  onOpenBooking: () => void;
  onOpenResume?: () => void;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({
  onOpenAi,
  onOpenBooking
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      // Hide dock when scrolling down so it never covers text being read
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        // Reveal dock when scrolling up
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 px-3.5 py-2 rounded-full liquid-glass shadow-2xl flex items-center gap-2.5 max-w-[92vw]"
        >
          {/* Primary CTA: Get in Touch */}
          <button
            onClick={() => {
              soundFx.playPop(600);
              onOpenBooking();
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-full liquid-glass-button text-white text-xs font-syne font-extrabold uppercase tracking-wider cursor-pointer transition-all active:scale-95 shrink-0"
          >
            <Calendar className="w-3.5 h-3.5 text-white" />
            <span>Get in Touch</span>
          </button>

          {/* Secondary Action: Chatbot */}
          <button
            onClick={() => {
              soundFx.playChime();
              onOpenAi();
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full liquid-glass-pill text-[#F4F0EA] hover:text-[#E06D91] text-xs font-mono font-medium cursor-pointer transition-all active:scale-95 shrink-0"
          >
            <Bot className="w-3.5 h-3.5 text-[#E06D91]" />
            <span>Chatbot</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

