'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Package, Anchor, ArrowUpRight, Globe2 } from 'lucide-react';
import {
  CERTIFICATIONS,
  TRADE_CORRIDORS,
  type TradeCorridor,
} from '@/data/tradeData';
import { cn } from '@/lib/utils';
import type { TranslationPack } from '@/data/i18n';
import type { ThemeMode } from './Header';
import { SpotlightCard } from './SpotlightCard';

const CorridorDeckMap = dynamic(
  () => import('./CorridorDeckMap').then((mod) => mod.CorridorDeckMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-[390px] sm:h-[460px] w-full rounded-2xl border border-dark-hairline bg-[#080A09] flex flex-col items-center justify-center gap-3 text-dark-muted">
        <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-brass-light/30 bg-brass-light/10">
          <Globe2 className="h-5 w-5 text-brass-light animate-pulse" aria-hidden="true" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
          Initializing 3D WebGL Globe...
        </span>
      </div>
    ),
  }
);

const PACKAGING_FORMATS = [
  {
    name: 'Multi-Wall Kraft + Poly-Liner',
    spec: '25–50 kg · Moisture-Barrier',
    detail: 'Prevents caking, mildew, and essential oil loss across 30–45 day ocean voyages.',
  },
  {
    name: 'PP Woven & Vacuum-Sealed Bags',
    spec: '5–50 kg · Rice & Pulses',
    detail: 'Sortex-cleaned Basmati & staples sealed against tropical port humidity.',
  },
  {
    name: 'UN Steel / HDPE Drums & IBC',
    spec: '200 L · Oleoresins & Chem.',
    detail: 'Leak-proof certified containment with batch-stamped CoA & MSDS packets.',
  },
  {
    name: 'Private-Label Retail Pouches',
    spec: '50 g – 1 kg · FDA / EU / GSO',
    detail: 'Stand-up zipper pouches, PET shaker jars, and custom barcode master cartons.',
  },
];

export function ComplianceSection({
  theme,
  t,
  onOpenQuote,
}: {
  theme: ThemeMode;
  t: TranslationPack;
  onOpenQuote: (context?: string) => void;
}) {
  const [activeCorridor, setActiveCorridor] = useState<TradeCorridor>(TRADE_CORRIDORS[0]);

  return (
    <section id="compliance" className="relative bg-alabaster text-ink py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl pb-12 border-b border-light-hairline">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[var(--accent)]">
            {t.compliance.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] tracking-[-0.02em] font-medium text-ink">
            {t.compliance.titleBefore}
            <em className="italic font-normal text-[var(--accent)]">{t.compliance.titleEm}</em>
            {t.compliance.titleAfter}
          </h2>
          <p className="mt-4 text-base text-ink-muted leading-relaxed">{t.compliance.desc}</p>
        </div>

        {/* 6-Column Certifications Bento with Spotlight */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {CERTIFICATIONS.map((cert) => (
            <SpotlightCard
              key={cert.code}
              spotlightColor="rgba(200, 138, 46, 0.14)"
              className="rounded-2xl border border-light-hairline bg-paper p-5 flex flex-col gap-2 overflow-hidden hover:border-[var(--accent)]/70 transition-colors"
            >
              <div className="relative z-20 flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--accent)]">
                  {cert.code}
                </span>
                <ShieldCheck className="h-4 w-4 text-[var(--accent)]/80" aria-hidden="true" />
              </div>
              <h3 className="relative z-20 font-serif text-xl font-medium text-ink leading-tight">
                {cert.name}
              </h3>
              <p className="relative z-20 text-xs text-ink-muted leading-relaxed">{cert.detail}</p>
            </SpotlightCard>
          ))}
        </div>

        {/* Real 3D deck.gl Map Stage + Packaging Standards Column */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 rounded-3xl border border-dark-hairline bg-[var(--band-dark-bg)] text-[var(--band-dark-fg)] p-6 sm:p-7 flex flex-col justify-between shadow-[0_30px_80px_rgba(10,11,10,0.16)] overflow-hidden transition-colors duration-300">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-bright)] inline-flex items-center gap-2">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="radar-ping absolute inline-flex h-full w-full rounded-full bg-emerald-light" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-light" />
                  </span>
                  {t.compliance.mapEyebrow}
                </p>
                <h3 className="mt-1 font-serif text-3xl sm:text-[2.1rem] font-medium leading-tight">
                  {t.compliance.mapTitle}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--header-border)] bg-[var(--band-dark-pill-bg)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--band-dark-muted)]">
                <Anchor className="h-3.5 w-3.5 text-[var(--accent-bright)]" aria-hidden="true" />
                {t.compliance.mapHint}
              </span>
            </div>

            <CorridorDeckMap
              activeCorridor={activeCorridor}
              onSelectCorridor={setActiveCorridor}
              theme={theme}
              globeLabel={t.compliance.globeView}
              mapLabel={t.compliance.flatMapView}
              resetLabel={t.compliance.resetCam}
            />

            {/* Hub Pills */}
            <div className="flex flex-wrap gap-2 mt-5 mb-5">
              {TRADE_CORRIDORS.map((corridor) => {
                const active = activeCorridor.id === corridor.id;
                return (
                  <button
                    key={corridor.id}
                    type="button"
                    onClick={() => setActiveCorridor(corridor)}
                    aria-pressed={active}
                    className={cn(
                      'rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] border transition-colors',
                      active
                        ? 'border-[var(--accent-bright)] bg-[var(--accent-bright)] text-[var(--accent-ink)] font-semibold shadow-[0_6px_20px_rgba(229,180,91,0.25)]'
                        : 'border-[var(--header-border)] bg-[var(--band-dark-pill-bg)] text-[var(--band-dark-muted)] hover:text-[var(--band-dark-fg)]'
                    )}
                  >
                    {corridor.hub.split(' / ')[0]}
                  </button>
                );
              })}
            </div>

            {/* Active Corridor Manifest Strip */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCorridor.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl border border-dark-hairline bg-[var(--band-dark-card)] p-4 sm:p-5"
              >
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--band-dark-muted)]">
                    {t.compliance.destTransit}
                  </p>
                  <p className="mt-1 font-serif text-xl text-[var(--band-dark-fg)]">
                    {activeCorridor.hub}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--accent-bright)] mt-0.5">
                    {activeCorridor.transitDays} · {activeCorridor.incoterms}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--band-dark-muted)]">
                    {t.compliance.regulatory}
                  </p>
                  <p className="mt-1 text-sm text-[var(--band-dark-fg)] font-medium">
                    {activeCorridor.standard}
                  </p>
                  <p className="font-mono text-[10px] text-[var(--band-dark-muted)] mt-0.5">
                    {activeCorridor.portType}
                  </p>
                </div>
                <div className="flex flex-col justify-between gap-2">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--band-dark-muted)]">
                      {t.compliance.activeVerticals}
                    </p>
                    <p className="mt-1 text-xs text-[var(--band-dark-fg)]/90 leading-snug">
                      {activeCorridor.highlightVerticals}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuote(`Corridor Freight Quote: India → ${activeCorridor.hub}`)
                    }
                    className="self-start inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-bright)] hover:underline"
                  >
                    {t.compliance.quoteLane}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <SpotlightCard
            spotlightColor="rgba(200, 138, 46, 0.12)"
            className="lg:col-span-4 rounded-3xl border border-light-hairline bg-paper p-6 sm:p-8 flex flex-col overflow-hidden"
          >
            <div className="relative z-20 flex flex-col flex-1">
              <div className="flex items-center gap-2.5 text-[var(--accent)]">
                <Package className="h-5 w-5" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
                  {t.compliance.pkgEyebrow}
                </span>
              </div>
              <h3 className="mt-3 font-serif text-3xl font-medium text-ink leading-tight">
                {t.compliance.pkgTitle}
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">{t.compliance.pkgDesc}</p>

              <div className="mt-6 flex-1 divide-y divide-light-hairline">
                {PACKAGING_FORMATS.map((pkg) => (
                  <div key={pkg.name} className="py-4 first:pt-2 last:pb-0">
                    <h4 className="font-serif text-xl font-medium text-ink">{pkg.name}</h4>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] mt-0.5">
                      {pkg.spec}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{pkg.detail}</p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onOpenQuote('Custom Private-Label & Packaging Specification')}
                className="mt-6 w-full min-h-12 rounded-full border border-obsidian bg-obsidian text-dark-ink font-mono text-[11px] font-medium uppercase tracking-[0.14em] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
              >
                {t.compliance.pkgBtn}
              </button>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
