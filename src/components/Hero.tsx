'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowDownRight, ArrowUpRight, ShieldCheck, Compass, Clock, ArrowDown } from 'lucide-react';
import { TRADE_CORRIDORS, type TradeMode } from '@/data/tradeData';
import type { TranslationPack } from '@/data/i18n';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(useGSAP);

interface HeroProps {
  mode: TradeMode;
  t: TranslationPack;
  onOpenQuote: (context?: string) => void;
}

const FEATURED_LANES = TRADE_CORRIDORS.slice(0, 4);

export function Hero({ mode, t, onOpenQuote }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const [laneIndex, setLaneIndex] = useState(0);
  const [istTime, setIstTime] = useState('');

  // Rotate live corridor card gently every 4.5s (respects reduced motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setLaneIndex((prev) => (prev + 1) % FEATURED_LANES.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  // Live Mumbai / IST Trade Desk clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('LIVE DESK');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (
      !bgParallaxRef.current ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const nx = (e.clientX / window.innerWidth - 0.5) * -18;
    const ny = (e.clientY / window.innerHeight - 0.5) * -12;
    gsap.to(bgParallaxRef.current, {
      x: nx,
      y: ny,
      duration: 0.9,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-line-inner', {
          yPercent: 108,
          opacity: 0,
          duration: 1.05,
          ease: 'power4.out',
          stagger: 0.1,
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-fade', {
          y: 20,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          stagger: 0.08,
          delay: 0.22,
          clearProps: 'transform,opacity',
        });
      });
      return () => mm.revert();
    },
    { scope: heroRef }
  );

  const activeLane = FEATURED_LANES[laneIndex];

  return (
    <section
      id="top"
      ref={heroRef}
      onPointerMove={handleHeroPointerMove}
      className="relative min-h-[100dvh] w-full bg-[var(--band-dark-bg)] text-[var(--band-dark-fg)] flex flex-col justify-between overflow-x-clip overflow-y-hidden transition-colors duration-300"
    >
      {/* Full-bleed atmospheric dusk port LCP media */}
      <div
        ref={bgParallaxRef}
        className="absolute -inset-4 z-0 overflow-hidden will-change-transform"
        aria-hidden="true"
      >
        <Image
          src="/images/hero-port.jpg"
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          style={{ opacity: 'var(--hero-img-opacity)' }}
          className="object-cover object-[72%_center] hero-drift transition-opacity duration-500"
        />
        <div
          className="absolute inset-0 transition-all duration-500"
          style={{ background: 'var(--hero-scrim-1)' }}
        />
        <div
          className="absolute inset-0 transition-all duration-500"
          style={{ background: 'var(--hero-scrim-2)' }}
        />
        {/* Subtle atmospheric architectural grid */}
        <div className="blueprint-grid absolute inset-0 opacity-25" />
        <div className="film-grain" />
      </div>

      {/* Header breathing room */}
      <div className="h-24 sm:h-28 shrink-0" aria-hidden="true" />

      {/* Main Editorial Hero Content + Right Live Trade Dispatch Card */}
      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-12 py-8 sm:py-10">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-8 items-end">
          {/* Left Typographic Column */}
          <div className="xl:col-span-8">
            <div className="hero-fade mb-7 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--band-dark-bg)]/72 backdrop-blur-md px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[var(--accent-bright)]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="radar-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-bright)]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-bright)]" />
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`${mode}-${t.hero.badgeB2B}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    {mode === 'B2B' ? t.hero.badgeB2B : t.hero.badgeB2C}
                  </motion.span>
                </AnimatePresence>
              </span>

              <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--band-dark-muted)]">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-bright)]" aria-hidden="true" />
                IEC · APEDA · FSSAI · AEO
              </span>
            </div>

            {/*
              Monumental Serif H1 with generous line-height & descender clearance
              so calligraphic 'g', 'y', 'j', 'p', and Devanagari/Arabic glyphs NEVER clip.
            */}
            <h1 className="font-serif font-medium tracking-[-0.025em] leading-[1.08] text-[clamp(3.2rem,7.8vw,6.9rem)] text-[var(--band-dark-fg)]">
              <span className="block overflow-y-hidden overflow-x-visible pb-[0.14em] -mb-[0.1em]">
                <span className="hero-line-inner block">{t.hero.titleLine1}</span>
              </span>
              <span className="block overflow-y-hidden overflow-x-visible pb-[0.24em] -mb-[0.16em]">
                <span className="hero-line-inner block">
                  <em className="italic font-normal text-[var(--accent-bright)] pe-[0.06em]">
                    {t.hero.titleEm}
                  </em>{' '}
                  {t.hero.titleLine2}
                </span>
              </span>
            </h1>

            <p className="hero-fade mt-6 max-w-xl text-base sm:text-[1.08rem] leading-[1.7] text-[var(--band-dark-fg)]/82 font-normal">
              {mode === 'B2B' ? t.hero.descB2B : t.hero.descB2C}
            </p>

            <div className="hero-fade mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={() => {
                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-bright)] px-7 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)] shadow-[0_14px_42px_rgba(229,180,91,0.32)] hover:brightness-105 transition-[filter]"
              >
                {t.hero.ctaPrimary}
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <button
                type="button"
                onClick={() =>
                  onOpenQuote(mode === 'B2B' ? t.hero.ctaSecondaryB2B : t.hero.ctaSecondaryB2C)
                }
                className="inline-flex items-center gap-2 rounded-full border border-[var(--header-border)] bg-[var(--band-dark-bg)]/52 backdrop-blur-md px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--band-dark-fg)] hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)] transition-colors"
              >
                {mode === 'B2B' ? t.hero.ctaSecondaryB2B : t.hero.ctaSecondaryB2C}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Live Trade Desk & Rotating Corridor Card */}
          <div className="hero-fade xl:col-span-4 flex flex-col items-start xl:items-end justify-end gap-4">
            <div className="w-full max-w-sm rounded-2xl border border-[var(--header-border)] bg-[var(--band-dark-bg)]/72 backdrop-blur-xl p-5 shadow-[0_24px_64px_rgba(0,0,0,0.28)]">
              <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-dark-hairline">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-bright)]">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  Active Export Desk
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[var(--band-dark-muted)]">
                  <Clock className="h-3 w-3 text-[var(--accent-bright)]" aria-hidden="true" />
                  {istTime || 'MUMBAI IST'}
                </span>
              </div>

              <div className="mt-4 min-h-[76px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLane.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[var(--band-dark-muted)]">
                      INNSA / INMUN → {activeLane.country}
                    </p>
                    <p className="mt-1 font-serif text-2xl font-medium text-[var(--band-dark-fg)] leading-tight">
                      {activeLane.hub}
                    </p>
                    <div className="mt-1.5 flex items-center gap-3 font-mono text-[10px] text-[var(--accent-bright)]">
                      <span>{activeLane.transitDays}</span>
                      <span className="text-[var(--band-dark-muted)]">·</span>
                      <span>{activeLane.incoterms}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Lane indicator dots + 3D Globe jump link */}
              <div className="mt-4 pt-3.5 border-t border-dark-hairline flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5" role="group" aria-label="Featured lanes">
                  {FEATURED_LANES.map((lane, i) => (
                    <button
                      key={lane.id}
                      type="button"
                      onClick={() => setLaneIndex(i)}
                      aria-label={`Preview corridor ${lane.hub}`}
                      aria-pressed={i === laneIndex}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === laneIndex
                          ? 'w-6 bg-[var(--accent-bright)]'
                          : 'w-2 bg-[var(--header-border)] hover:bg-[var(--accent-bright)]/60'
                      }`}
                    />
                  ))}
                </div>

                <a
                  href="#compliance"
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--band-dark-fg)] hover:text-[var(--accent-bright)] transition-colors"
                >
                  3D Globe
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Trade Manifest Metrics Strip */}
      <div className="relative z-10 border-t border-dark-hairline bg-[var(--band-dark-bg)]/78 backdrop-blur-md transition-colors duration-300">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12 py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-6">
            {t.hero.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`hero-fade ${
                  idx < t.hero.stats.length - 1 ? 'lg:border-e lg:border-dark-hairline lg:pe-6' : ''
                }`}
              >
                <p className="font-serif text-2xl sm:text-[2rem] leading-tight font-medium text-[var(--accent-bright)]">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--band-dark-muted)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <a
            href="#catalog"
            aria-label="Scroll to trade portfolio"
            className="hidden lg:inline-flex items-center gap-2 rounded-full border border-[var(--header-border)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--band-dark-muted)] hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)] transition-colors shrink-0"
          >
            Scroll
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
