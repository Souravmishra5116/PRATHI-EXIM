'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Layers, ShieldCheck, Globe, UserCheck } from 'lucide-react';
import type { TranslationPack } from '@/data/i18n';
import { SpotlightCard } from './SpotlightCard';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PILLAR_ICONS = [Layers, ShieldCheck, Globe, UserCheck];

export function ManifestoSection({ t }: { t: TranslationPack }) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.manifesto-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });

        gsap.to('.manifesto-float-card', {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative bg-alabaster text-ink py-20 sm:py-28 lg:py-32 border-b border-light-hairline overflow-x-clip"
    >
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-8">
            <p className="manifesto-reveal font-mono text-[11px] uppercase tracking-[0.26em] text-[var(--accent)]">
              {t.manifesto.eyebrow}
            </p>
            <h2 className="manifesto-reveal font-serif text-[clamp(2.5rem,5vw,4.4rem)] leading-[1.02] tracking-[-0.02em] font-medium text-ink">
              {t.manifesto.titleBefore}
              <em className="italic font-normal text-[var(--accent)]">{t.manifesto.titleEm}</em>
              {t.manifesto.titleAfter}
            </h2>
            <p className="manifesto-reveal max-w-xl text-base sm:text-lg leading-[1.7] text-ink-muted">
              {t.manifesto.body}
            </p>

            <div className="manifesto-reveal pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-light-hairline">
              {t.manifesto.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx];
                return (
                  <SpotlightCard
                    key={pillar.title}
                    spotlightColor="rgba(200, 138, 46, 0.14)"
                    className="rounded-2xl border border-light-hairline bg-paper p-5 space-y-2.5 overflow-hidden hover:border-[var(--accent)]/50 transition-colors"
                  >
                    <div className="relative z-20 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-light-hairline bg-linen text-[var(--accent)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="relative z-20 font-serif text-2xl font-medium text-ink leading-tight">
                      {pillar.title}
                    </h3>
                    <p className="relative z-20 text-sm leading-relaxed text-ink-muted">
                      {pillar.desc}
                    </p>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 relative pt-4 lg:pt-10">
            <div className="relative">
              <figure className="overflow-hidden rounded-2xl border border-light-hairline bg-linen shadow-[0_30px_70px_rgba(20,21,18,0.12)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/consolidation-warehouse.jpg"
                    alt="Sunlit export consolidation warehouse with neatly stacked wooden pallets of kraft paper sacks awaiting container stuffing"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-5 py-3.5 flex items-center justify-between border-t border-light-hairline bg-paper">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                    {t.manifesto.hubCaption}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink font-medium">
                    Navi Mumbai · Mundra
                  </span>
                </figcaption>
              </figure>

              <div className="manifesto-float-card relative sm:absolute sm:-bottom-10 sm:-start-10 mt-6 sm:mt-0 max-w-[300px] rounded-2xl border border-dark-hairline bg-[var(--band-dark-card)] text-[var(--band-dark-fg)] p-6 shadow-[0_28px_60px_rgba(10,11,10,0.25)] transition-colors duration-300">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-bright)]">
                  {t.manifesto.cardEyebrow}
                </p>
                <p className="mt-2 font-serif text-4xl leading-none font-medium">
                  {t.manifesto.cardStat}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--band-dark-muted)]">
                  {t.manifesto.cardBody}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
