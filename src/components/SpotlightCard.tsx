'use client';

import React, { useRef } from 'react';
import { cn } from '@/lib/utils';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  spotlightColor?: string;
  tilt?: boolean;
  maxTilt?: number;
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = 'rgba(229, 180, 91, 0.14)',
  tilt = false,
  maxTilt = 4,
  onMouseMove,
  onMouseLeave,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseMove?.(e);
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.setProperty('--spot-opacity', '1');

    if (
      tilt &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const px = (x / rect.width - 0.5) * 2;
      const py = (y / rect.height - 0.5) * 2;
      el.style.transform = `perspective(1000px) rotateX(${(-py * maxTilt).toFixed(2)}deg) rotateY(${(
        px * maxTilt
      ).toFixed(2)}deg)`;
    }
  };

  const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseLeave?.(e);
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
    if (tilt) {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        {
          '--spot-color': spotlightColor,
          '--mx': '50%',
          '--my': '50%',
          '--spot-opacity': '0',
          transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        } as React.CSSProperties
      }
      className={cn('spotlight-card relative', className)}
      {...rest}
    >
      <div className="spotlight-glow pointer-events-none absolute inset-0 rounded-[inherit] z-10" aria-hidden="true" />
      {children}
    </div>
  );
}
