'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Check, MoveHorizontal } from 'lucide-react';
import { PROCESS_STAGES } from '@/data/tradeData';
import type { TranslationPack } from '@/data/i18n';
import { SpotlightCard } from './SpotlightCard';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ProcessScrollytelling({ t }: { t: TranslationPack }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const track = trackRef.current;
        const container = sectionRef.current;
        if (!track || !container) return;

        const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

        gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            pin: true,
            scrub: 0.9,
            start: 'top top',
            end: () => `+=${getScrollAmount()}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative bg-[var(--band-dark-bg)] text-[var(--band-dark-fg)] overflow-x-clip border-b border-dark-hairline transition-colors duration-300"
    >
      <div className="film-grain" aria-hidden="true" />

      <div className="relative z-10 lg:min-h-[100dvh] lg:flex lg:flex-col lg:justify-center py-20 lg:py-16">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 mb-10 lg:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[var(--accent-bright)]">
              {t.process.eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2.3rem,4.5vw,3.9rem)] leading-[1.02] tracking-[-0.02em] font-medium">
              {t.process.titleBefore}
              <em className="italic font-normal text-[var(--accent-bright)]">{t.process.titleEm}</em>
              {t.process.titleAfter}
            </h2>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--band-dark-muted)] inline-flex items-center gap-1.5">
              <MoveHorizontal className="h-3.5 w-3.5 text-[var(--accent-bright)]" aria-hidden="true" />
              {t.process.badge}
            </span>
            <div className="hidden lg:block w-52 h-[2px] bg-[var(--header-border)] overflow-hidden rounded-full">
              <div
                ref={progressRef}
                className="h-full w-full bg-[var(--accent-bright)] origin-left"
                style={{ transform: 'scaleX(0.15)' }}
              />
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          className="px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-nowrap gap-6 lg:gap-8 lg:w-max will-change-transform"
        >
          {PROCESS_STAGES.map((stage) => (
            <article
              key={stage.number}
              data-cursor="SCROLL"
              className="group relative lg:w-[440px] xl:w-[490px] lg:shrink-0"
            >
              <SpotlightCard
                spotlightColor="rgba(229, 180, 91, 0.14)"
                className="h-full flex flex-col overflow-hidden rounded-2xl border border-dark-hairline bg-[var(--band-dark-card)] transition-colors hover:border-[var(--accent-bright)]/55"
              >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-surface">
                <Image
                  src={stage.image}
                  alt={stage.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 490px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="font-serif text-4xl font-medium leading-none text-dark-ink drop-shadow">
                    {stage.number}
                  </span>
                  <span className="rounded-full border border-white/20 bg-obsidian/75 backdrop-blur-md px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
                    {stage.metric}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-bright)]">
                  {stage.subtitle}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-medium text-[var(--band-dark-fg)] leading-tight">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.68] text-[var(--band-dark-muted)] flex-1">
                  {stage.description}
                </p>

                <ul className="mt-5 pt-4 border-t border-dark-hairline space-y-2">
                  {stage.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-[var(--band-dark-fg)]/90">
                      <Check
                        className="h-3.5 w-3.5 text-[var(--accent-bright)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              </SpotlightCard>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
