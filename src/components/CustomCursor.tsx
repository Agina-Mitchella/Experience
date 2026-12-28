import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';

interface CustomCursorProps {
  primaryColor?: string;
  accentColor?: string;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({
  primaryColor = '#10b981', // Emerald
  accentColor = '#a855f7',  // Violet Purple
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hoverText, setHoverText] = useState<string | null>(null);

  // Motion values for ultra-smooth position tracking
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for trailing magnetic ring
  const ringSpringConfig = { damping: 22, stiffness: 220, mass: 0.5 };
  const ringX = useSpring(mouseX, ringSpringConfig);
  const ringY = useSpring(mouseY, ringSpringConfig);

  useEffect(() => {
    // Only run on fine pointer devices (desktop/mouse)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      setIsVisible(true);

      // Magnetic pull logic when hovering over buttons or links
      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest('button, a, [role="button"], .cursor-pointer, input, textarea');

      if (interactiveEl) {
        setIsHovered(true);
        
        // Check for custom cursor label
        const label = interactiveEl.getAttribute('data-cursor-label');
        setHoverText(label || null);

        // Magnetic snap towards center of element
        const rect = interactiveEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Subtle 25% pull toward element center
        const magneticX = e.clientX + (centerX - e.clientX) * 0.25;
        const magneticY = e.clientY + (centerY - e.clientY) * 0.25;

        mouseX.set(magneticX);
        mouseY.set(magneticY);
      } else {
        setIsHovered(false);
        setHoverText(null);
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      }
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Outer Magnetic Trailing Ring */}
      <motion.div
        className="absolute -top-5 -left-5 w-10 h-10 rounded-full border border-emerald-400/60 backdrop-blur-[2px] flex items-center justify-center shadow-lg"
        style={{
          x: ringX,
          y: ringY,
          boxShadow: isHovered
            ? `0 0 25px ${primaryColor}66, inset 0 0 15px ${accentColor}44`
            : `0 0 12px ${primaryColor}33`,
        }}
        animate={{
          scale: isClicked ? 0.75 : isHovered ? 1.6 : 1,
          borderColor: isHovered ? '#34d399' : '#10b98188',
          backgroundColor: isHovered ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.03)',
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      >
        {/* Optional Hover Label */}
        {hoverText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[9px] font-mono font-bold text-emerald-200 tracking-wider uppercase px-1.5 py-0.5 rounded-full bg-slate-950/80 border border-emerald-400/40"
          >
            {hoverText}
          </motion.span>
        )}
      </motion.div>

      {/* Inner Precision Dot */}
      <motion.div
        className="absolute -top-1 -left-1 w-2 h-2 rounded-full bg-emerald-400 shadow-md"
        style={{
          x: mouseX,
          y: mouseY,
          backgroundColor: isHovered ? accentColor : primaryColor,
        }}
        animate={{
          scale: isClicked ? 1.8 : isHovered ? 0.5 : 1,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 400 }}
      />
    </div>
  );
};
