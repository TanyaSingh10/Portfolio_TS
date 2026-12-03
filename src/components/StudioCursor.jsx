import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export default function StudioCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { damping: 28, stiffness: 420, mass: 0.4 });
  const springY = useSpring(cursorY, { damping: 28, stiffness: 420, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    setEnabled(true);

    const onMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);
      const target = e.target.closest('[data-cursor]');
      setLabel(target ? target.getAttribute('data-cursor') || '' : '');
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReducedMotion, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed top-0 left-0 z-[60] -translate-x-1/2 -translate-y-1/2 hidden lg:flex items-center gap-2"
    >
      <div
        className={`border transition-all duration-150 flex items-center justify-center ${
          label
            ? 'w-5 h-5 border-[#FF5733] bg-[#FF5733]/15'
            : 'w-3.5 h-3.5 border-[#253BEE]'
        }`}
      >
        <span className="w-1 h-1 bg-[#171717]" />
      </div>
      {label && (
        <span className="px-1.5 py-0.5 bg-[#171717] text-[#EDECE6] font-mono-tech text-[9px] tracking-[0.16em] uppercase whitespace-nowrap">
          {label}
        </span>
      )}
    </motion.div>
  );
}
