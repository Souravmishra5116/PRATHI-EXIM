'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { cn } from '@/lib/utils';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number;
  innerStrength?: number;
}

export function MagneticButton({
  children,
  className,
  strength = 0.28,
  innerStrength = 0.14,
  type = 'button',
  onMouseMove,
  onMouseLeave,
  ...rest
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  const canMagnetize = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e);
    if (!canMagnetize() || !btnRef.current) return;

    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(btnRef.current, {
      x: x * strength,
      y: y * strength,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    if (labelRef.current) {
      gsap.to(labelRef.current, {
        x: x * innerStrength,
        y: y * innerStrength,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e);
    if (!btnRef.current) return;

    gsap.to(btnRef.current, {
      x: 0,
      y: 0,
      duration: 0.65,
      ease: 'elastic.out(1, 0.35)',
      overwrite: 'auto',
    });

    if (labelRef.current) {
      gsap.to(labelRef.current, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: 'elastic.out(1, 0.35)',
        overwrite: 'auto',
      });
    }
  };

  return (
    <button
      ref={btnRef}
      type={type}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn('will-change-transform', className)}
      {...rest}
    >
      <span
        ref={labelRef}
        className="inline-flex items-center justify-center gap-2 pointer-events-none will-change-transform"
      >
        {children}
      </span>
    </button>
  );
}
