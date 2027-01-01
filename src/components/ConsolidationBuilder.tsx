'use client';

import { useMemo } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Minus,
  Plus,
  RotateCcw,
  ArrowUpRight,
  Box,
  AlertTriangle,
  Sparkles,
  FileCheck2,
} from 'lucide-react';
import {
  CONTAINER_PRESETS,
  formatMoney,
  VERTICALS,
  type ContainerPreset,
  type CurrencyCode,
} from '@/data/tradeData';
import { cn } from '@/lib/utils';
import type { TranslationPack } from '@/data/i18n';
import { SpotlightCard } from './SpotlightCard';

interface ConsolidationBuilderProps {
  currency: CurrencyCode;
  t: TranslationPack;
  containerId: ContainerPreset['id'];
  onContainerChange: (id: ContainerPreset['id']) => void;
  pallets: Record<string, number>;
  onPalletChange: (verticalId: string, delta: number) => void;
  onApplyPresetLoad: (containerId: ContainerPreset['id'], nextPallets: Record<string, number>) => void;
  onResetPallets: () => void;
  onSubmitLoadQuote: (summary: string) => void;
}

const QUICK_MIXES: {
  label: string;
  containerId: ContainerPreset['id'];
  pallets: Record<string, number>;
}[] = [
  {
    label: 'Diaspora Grocery 40HC',
    containerId: '40HC',
    pallets: { 'agro-food': 14, 'handicrafts-decor': 7, 'textiles-apparel': 6, 'chemicals-pharma': 4 },
  },
  {
    label: 'Trial Export LCL',
    containerId: 'LCL',
    pallets: { 'agro-food': 3, 'handicrafts-decor': 2, 'leather-footwear': 1 },
  },
  {
    label: 'Industrial Import 20FT',
    containerId: '20FT',
    pallets: { 'electronics-plastics': 9, 'engineering-auto': 6, 'chemicals-pharma': 3 },
  },
];

export function ConsolidationBuilder({
  currency,
  t,
  containerId,
  onContainerChange,
  pallets,
  onPalletChange,
  onApplyPresetLoad,
  onResetPallets,
  onSubmitLoadQuote,
}: ConsolidationBuilderProps) {
  const preset =
    CONTAINER_PRESETS.find((c) => c.id === containerId) || CONTAINER_PRESETS[1];

  const stats = useMemo(() => {
    let totalPallets = 0;
    let totalCbm = 0;
    let totalWeight = 0;
    let estUSD = 0;
    const segments: { id: string; label: string; cbm: number; color: string; count: number }[] = [];

    for (const v of VERTICALS) {
      const count = pallets[v.id] || 0;
      if (count > 0) {
        const cbm = count * v.palletCbm;
        totalPallets += count;
        totalCbm += cbm;
        totalWeight += count * v.palletWeightMt;
        estUSD += count * v.palletEstUSD;
        segments.push({
          id: v.id,
          label: v.shortTitle,
          cbm,
          color: v.accentSwatch,
          count,
        });
      }
    }

    const cbmPct = Math.min(100, (totalCbm / preset.capacityCbm) * 100);
    const weightPct = Math.min(100, (totalWeight / preset.maxWeightMt) * 100);
    const overloaded = totalCbm > preset.capacityCbm || totalWeight > preset.maxWeightMt;

    return { totalPallets, totalCbm, totalWeight, estUSD, segments, cbmPct, weightPct, overloaded };
  }, [pallets, preset]);

  const handleRequestConsolidated = () => {
    const itemsText = stats.segments
      .map((s) => `${s.count}x ${s.label} (${s.cbm.toFixed(1)} CBM)`)
      .join(', ');
    const summary =
      stats.totalPallets > 0
        ? `${preset.label} | ${stats.totalCbm.toFixed(1)} CBM / ${stats.totalWeight.toFixed(
            1
          )} MT | Mix: ${itemsText}`
        : `${preset.label} consolidation quote request`;
    onSubmitLoadQuote(summary);
  };

  return (
    <section
      id="consolidation"
      className="relative bg-[var(--band-dark-alt)] text-[var(--band-dark-fg)] py-20 sm:py-28 lg:py-32 border-y border-dark-hairline overflow-x-clip transition-colors duration-300"
    >
      {/* Architectural blueprint drafting grid + warm ambient brass vignette */}
      <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 78% 36%, rgba(229,180,91,0.12), transparent 52%), radial-gradient(circle at 14% 78%, rgba(15,107,80,0.09), transparent 46%)',
        }}
        aria-hidden="true"
      />
      <div className="film-grain" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Heading & Container Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-dark-hairline">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[var(--accent-bright)] inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="radar-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-bright)]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-bright)]" />
              </span>
              {t.consolidation.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.5rem,5vw,4.35rem)] leading-[1.0] tracking-[-0.025em] font-medium text-[var(--band-dark-fg)]">
              {t.consolidation.titleBefore}
              <em className="italic font-normal text-[var(--accent-bright)]">
                {t.consolidation.titleEm}
              </em>
              {t.consolidation.titleAfter}
            </h2>
            <p className="mt-4 text-base text-[var(--band-dark-muted)] leading-relaxed">
              {t.consolidation.desc}
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3">
            <div
              role="group"
              aria-label="Select container capacity preset"
              className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--header-border)] bg-[var(--band-dark-card)]/95 backdrop-blur-md p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.2)]"
            >
              {CONTAINER_PRESETS.map((item) => {
                const active = containerId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onContainerChange(item.id)}
                    aria-pressed={active}
                    className={cn(
                      'relative px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.12em] transition-colors',
                      active ? 'text-[var(--accent-ink)] font-semibold' : 'text-[var(--band-dark-muted)] hover:text-[var(--band-dark-fg)]'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="container-preset-pill"
                        className="absolute inset-0 rounded-full bg-[var(--accent-bright)] shadow-[0_4px_16px_rgba(229,180,91,0.3)]"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* One-Click Preset Mix Chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--band-dark-muted)] inline-flex items-center gap-1">
                <Sparkles className="h-3 w-3 text-[var(--accent-bright)]" aria-hidden="true" />
                {t.consolidation.quickMix}
              </span>
              {QUICK_MIXES.map((mix) => (
                <button
                  key={mix.label}
                  type="button"
                  onClick={() => onApplyPresetLoad(mix.containerId, mix.pallets)}
                  className="rounded-full border border-[var(--header-border)] bg-[var(--band-dark-pill-bg)] px-3 py-1 font-mono text-[10px] text-[var(--band-dark-muted)] hover:border-[var(--accent-bright)]/60 hover:text-[var(--accent-bright)] transition-colors"
                >
                  {mix.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Studio Main Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Enhanced Pallet Allocator Rows with Thumbnails & Spotlight */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--band-dark-muted)]">
                {t.consolidation.allocateLabel}
              </span>
              {stats.totalPallets > 0 && (
                <button
                  type="button"
                  onClick={onResetPallets}
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--band-dark-muted)] hover:text-[var(--accent-bright)] transition-colors"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  {t.consolidation.clearLoad}
                </button>
              )}
            </div>

            {VERTICALS.map((v) => {
              const count = pallets[v.id] || 0;
              const loadSharePct =
                count > 0 ? Math.round(((count * v.palletCbm) / preset.capacityCbm) * 100) : 0;

              return (
                <SpotlightCard
                  key={v.id}
                  spotlightColor={`${v.accentSwatch}28`}
                  className={cn(
                    'flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border p-3.5 sm:p-4 transition-colors overflow-hidden',
                    count > 0
                      ? 'border-[var(--accent-bright)]/55 bg-[var(--band-dark-card)] shadow-[0_14px_34px_rgba(0,0,0,0.14)]'
                      : 'border-dark-hairline bg-[var(--band-dark-card)]/60 hover:border-[var(--accent-bright)]/40'
                  )}
                >
                  <div className="relative z-20 flex items-center gap-3.5 min-w-0">
                    {/* Swatch indicator + real product thumbnail */}
                    <div className="relative h-12 w-14 rounded-xl overflow-hidden shrink-0 border border-white/15 bg-charcoal">
                      <Image
                        src={v.image}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                      <span
                        className="absolute bottom-0 inset-x-0 h-1"
                        style={{ backgroundColor: v.accentSwatch }}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-[var(--accent-bright)]">{v.index}</span>
                        <h3 className="font-serif text-xl font-medium text-[var(--band-dark-fg)] truncate">
                          {v.title}
                        </h3>
                        {count > 0 && (
                          <span className="hidden sm:inline-flex rounded-full bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[9px] text-[var(--accent)]">
                            {loadSharePct}% vol
                          </span>
                        )}
                      </div>
                      <p className="font-mono text-[10px] tracking-[0.08em] text-[var(--band-dark-muted)] mt-0.5">
                        {v.palletCbm} CBM · {v.palletWeightMt} MT · ~
                        {formatMoney(v.palletEstUSD, currency)} / pallet
                      </p>
                    </div>
                  </div>

                  <div className="relative z-20 flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => onPalletChange(v.id, -1)}
                      disabled={count === 0}
                      aria-label={`Remove one pallet of ${v.title}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--header-border)] bg-[var(--band-dark-bg)] text-[var(--band-dark-fg)] disabled:opacity-30 disabled:cursor-not-allowed hover:border-[var(--accent-bright)] transition-colors"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span
                      className="w-9 text-center font-mono text-sm font-semibold text-[var(--band-dark-fg)]"
                      aria-live="polite"
                    >
                      {count}
                    </span>
                    <button
                      type="button"
                      onClick={() => onPalletChange(v.id, 1)}
                      aria-label={`Add one pallet of ${v.title}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--accent-bright)]/60 bg-[var(--accent-soft)] text-[var(--accent-bright)] hover:bg-[var(--accent-bright)] hover:text-[var(--accent-ink)] transition-colors"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>

          {/* Right: 3D Isometric Cutaway Shipping Container Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <SpotlightCard
              tilt
              maxTilt={2.5}
              spotlightColor="rgba(229, 180, 91, 0.16)"
              data-cursor="MANIFEST"
              className="rounded-3xl border border-dark-hairline bg-[var(--band-dark-card)] p-6 sm:p-7 shadow-[0_34px_90px_rgba(0,0,0,0.22)] overflow-hidden transition-colors duration-300"
            >
              <div className="relative z-20">
                <div className="flex items-center justify-between gap-2 pb-5 border-b border-dark-hairline">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-bright)]">
                      {t.consolidation.manifestEyebrow}
                    </span>
                    <h3 className="font-serif text-3xl font-medium text-[var(--band-dark-fg)] mt-0.5 leading-none">
                      {preset.label}
                    </h3>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                    <Box className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <p className="mt-3 text-xs text-[var(--band-dark-muted)] leading-relaxed">{preset.description}</p>

                {/* 3D Isometric Shipping Container Cutaway */}
                <div className="mt-6">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] mb-3">
                    <span className="text-[var(--band-dark-muted)]">
                      {t.consolidation.volumeFill} ({preset.capacityCbm} CBM)
                    </span>
                    <span
                      className={
                        stats.overloaded
                          ? 'text-red-400 font-semibold'
                          : 'text-brass-light font-semibold'
                      }
                    >
                      {stats.totalCbm.toFixed(1)} CBM ({Math.round(stats.cbmPct)}%)
                    </span>
                  </div>

                  {/* Isometric perspective container box */}
                  <div
                    className="relative pt-4 pb-2"
                    role="img"
                    aria-label={`3D container cutaway visualization: ${stats.totalCbm.toFixed(
                      1
                    )} of ${preset.capacityCbm} cubic meters used across ${stats.segments.length} verticals.`}
                  >
                    {/* Container Roof Plane (skewed perspective) */}
                    <div
                      className="h-4 mx-2 rounded-t-md border-x border-t border-white/25 bg-gradient-to-r from-[#232722] via-[#2C312B] to-[#1D211D] container-corrugation"
                      style={{ transform: 'perspective(300px) rotateX(48deg) translateY(3px)' }}
                      aria-hidden="true"
                    />

                    {/* Container Main Cutaway Interior */}
                    <div className="relative h-28 w-full rounded-b-lg border-x-2 border-b-2 border-white/30 bg-[#0B0D0B] p-2.5 shadow-[inset_0_16px_30px_rgba(0,0,0,0.85)] flex items-stretch gap-1.5 overflow-hidden">
                      {/* Interior Corrugation */}
                      <div
                        className="pointer-events-none absolute inset-0 opacity-40 container-corrugation"
                        aria-hidden="true"
                      />
                      {/* Brass Corner Castings */}
                      <span className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 bg-brass-light/70" aria-hidden="true" />
                      <span className="pointer-events-none absolute top-0 right-0 h-2.5 w-2.5 bg-brass-light/70" aria-hidden="true" />
                      <span className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 bg-brass-light/70" aria-hidden="true" />
                      <span className="pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 bg-brass-light/70" aria-hidden="true" />

                      {stats.segments.length === 0 ? (
                        <div className="relative z-10 flex-1 flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.14em] text-dark-muted/70">
                          {t.consolidation.emptyBox}
                        </div>
                      ) : (
                        stats.segments.map((seg) => {
                          const widthPct = Math.max(6, (seg.cbm / preset.capacityCbm) * 100);
                          return (
                            <motion.div
                              key={seg.id}
                              layout
                              initial={{ scaleY: 0, opacity: 0 }}
                              animate={{ scaleY: 1, opacity: 1 }}
                              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                              style={{
                                flexBasis: `${widthPct}%`,
                                background: `linear-gradient(160deg, ${seg.color}ee 0%, ${seg.color}99 100%)`,
                                boxShadow: `inset 0 6px 0 rgba(255,255,255,0.22), inset -4px 0 0 rgba(0,0,0,0.35), 0 8px 18px rgba(0,0,0,0.5)`,
                              }}
                              title={`${seg.label}: ${seg.count} pallet(s) · ${seg.cbm.toFixed(1)} CBM`}
                              className="relative z-10 rounded-sm origin-bottom flex flex-col justify-between p-1.5 min-w-[20px] border border-white/20"
                            >
                              <span className="w-full h-1 rounded-full bg-white/30" aria-hidden="true" />
                              <span className="font-mono text-[9px] font-bold text-white drop-shadow truncate">
                                {seg.count}P
                              </span>
                            </motion.div>
                          );
                        })
                      )}
                    </div>

                    {/* Container Floor Deck Shadow */}
                    <div
                      className="mx-3 h-2 rounded-b-full bg-black/75 blur-sm"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Gross Payload Bar */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] mb-1.5">
                      <span className="text-[var(--band-dark-muted)]">
                        {t.consolidation.grossPayload} ({preset.maxWeightMt} MT max)
                      </span>
                      <span className="text-[var(--band-dark-fg)]">
                        {stats.totalWeight.toFixed(2)} MT ({Math.round(stats.weightPct)}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[var(--header-border)] overflow-hidden">
                      <motion.div
                        className={cn(
                          'h-full rounded-full',
                          stats.totalWeight > preset.maxWeightMt
                            ? 'bg-red-500'
                            : 'bg-gradient-to-r from-brass to-brass-light'
                        )}
                        animate={{ width: `${stats.weightPct}%` }}
                        transition={{ duration: 0.35 }}
                      />
                    </div>
                  </div>
                </div>

                {stats.overloaded && (
                  <div
                    role="alert"
                    className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-400/40 bg-red-950/45 p-3 text-xs text-red-200"
                  >
                    <AlertTriangle
                      className="h-4 w-4 shrink-0 mt-0.5 text-red-300"
                      aria-hidden="true"
                    />
                    <span>
                      Exceeds single {preset.label} limit. Switch to{' '}
                      <strong>40ft High-Cube</strong> or split into two bookings.
                    </span>
                  </div>
                )}

                {/* Legend Pills */}
                {stats.segments.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-dark-hairline flex flex-wrap gap-2">
                    {stats.segments.map((seg) => (
                      <span
                        key={seg.id}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-dark-ink/85"
                      >
                        <span
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{ backgroundColor: seg.color }}
                          aria-hidden="true"
                        />
                        {seg.label} · {seg.count}p
                      </span>
                    ))}
                  </div>
                )}

                {/* Single B/L Savings Callout */}
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-dark-hairline bg-[var(--band-dark-pill-bg)] px-3 py-2.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--band-dark-muted)] block">
                      {t.consolidation.documents}
                    </span>
                    <span className="mt-0.5 inline-flex items-center gap-1 font-mono text-xs text-[var(--band-dark-fg)] font-medium">
                      <FileCheck2 className="h-3.5 w-3.5 text-[var(--accent-bright)]" aria-hidden="true" />
                      {t.consolidation.oneDoc}
                    </span>
                  </div>
                  <div className="rounded-xl border border-dark-hairline bg-[var(--band-dark-pill-bg)] px-3 py-2.5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--band-dark-muted)] block">
                      {t.consolidation.totalPallets}
                    </span>
                    <span className="mt-0.5 block font-mono text-xs text-[var(--band-dark-fg)] font-medium">
                      {stats.totalPallets} Unit{stats.totalPallets === 1 ? '' : 's'}
                    </span>
                  </div>
                </div>

                {/* Cargo Value & CTA */}
                <div className="mt-6 pt-5 border-t border-dark-hairline space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--band-dark-muted)]">
                      {t.consolidation.estCargoValue} ({currency})
                    </span>
                    <span className="font-serif text-4xl leading-none font-medium text-[var(--accent-bright)]">
                      {formatMoney(stats.estUSD, currency)}
                    </span>
                  </div>
                  <p className="font-mono text-[10px] text-[var(--band-dark-muted)] tracking-[0.06em]">
                    {t.consolidation.fobNote}
                  </p>

                  <button
                    type="button"
                    onClick={handleRequestConsolidated}
                    className="mt-2 w-full min-h-12 rounded-full bg-[var(--accent-bright)] text-[var(--accent-ink)] font-mono text-[11px] font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 shadow-[0_12px_32px_rgba(229,180,91,0.28)] hover:brightness-105 transition-[filter]"
                  >
                    {t.consolidation.requestBtn}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
