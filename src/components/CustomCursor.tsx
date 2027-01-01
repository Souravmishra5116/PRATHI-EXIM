'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isPressed, setIsPressed] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);

  // Concentric spring trackers (zero CSS transform conflicts!)
  const dotX = useSpring(rawX, { stiffness: 950, damping: 46, mass: 0.18 });
  const dotY = useSpring(rawY, { stiffness: 950, damping: 46, mass: 0.18 });
  const ringX = useSpring(rawX, { stiffness: 300, damping: 28, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 300, damping: 28, mass: 0.45 });

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || prefersReduced) return;

    const rafId = window.requestAnimationFrame(() => setEnabled(true));

    const handleMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelEl = target.closest<HTMLElement>('[data-cursor]');
      const label = labelEl?.dataset.cursor || '';
      setCursorLabel(label);

      const interactiveEl = target.closest(
        'a, button, select, input, textarea, [role="button"], [tabindex="0"]'
      );
      setIsInteractive(Boolean(interactiveEl) || Boolean(label));
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9990]" aria-hidden="true">
      {/* Silky Outer Ring / Context Label Pill — anchored at top:0 left:0 with translateX/Y -50% */}
      <motion.div
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isPressed ? 0.85 : 1,
          width: cursorLabel ? 88 : isInteractive ? 48 : 32,
          height: cursorLabel ? 32 : isInteractive ? 48 : 32,
        }}
        transition={{
          opacity: { duration: 0.2 },
          scale: { duration: 0.14 },
          width: { type: 'spring', stiffness: 380, damping: 28 },
          height: { type: 'spring', stiffness: 380, damping: 28 },
        }}
        className="fixed top-0 left-0 rounded-full border border-[var(--accent-bright)]/75 bg-[var(--accent-bright)]/10 backdrop-blur-[2px] flex items-center justify-center shadow-[0_0_24px_rgba(229,180,91,0.18)]"
      >
        {cursorLabel && (
          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-bright)] whitespace-nowrap">
            {cursorLabel}
          </span>
        )}
      </motion.div>

      {/* Crisp Inner Concentric Brass Dot */}
      <motion.div
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          opacity: visible && !cursorLabel ? 1 : 0,
          scale: isPressed ? 0.6 : isInteractive ? 0.5 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-[var(--accent-bright)] shadow-[0_0_10px_rgba(229,180,91,0.75)]"
      />
    </div>
  );
}
