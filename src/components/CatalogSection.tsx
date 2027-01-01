'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, ShoppingBag, FileText, RotateCcw, ArrowUpRight, Check } from 'lucide-react';
import {
  formatMoney,
  VERTICALS,
  type CurrencyCode,
  type FilterKey,
  type TradeMode,
  type TradeVertical,
} from '@/data/tradeData';
import { cn } from '@/lib/utils';
import type { TranslationPack } from '@/data/i18n';
import { SpotlightCard } from './SpotlightCard';

interface CatalogSectionProps {
  mode: TradeMode;
  currency: CurrencyCode;
  t: TranslationPack;
  onModeChange: (mode: TradeMode) => void;
  onInspectVertical: (vertical: TradeVertical) => void;
  onAddToCart: (vertical: TradeVertical) => void;
  onAddToConsolidation: (vertical: TradeVertical) => void;
  consolidatedPallets: Record<string, number>;
}

const FILTER_OPTIONS: { key: FilterKey; label: string; count: number }[] = [
  { key: 'ALL', label: 'All Verticals', count: VERTICALS.length },
  {
    key: 'EXPORT',
    label: 'Export Focus',
    count: VERTICALS.filter((v) => v.direction === 'EXPORT').length,
  },
  {
    key: 'BOTH',
    label: 'Two-Way Trade',
    count: VERTICALS.filter((v) => v.direction === 'BOTH').length,
  },
  {
    key: 'IMPORT',
    label: 'Import Division',
    count: VERTICALS.filter((v) => v.direction === 'IMPORT').length,
  },
];

function directionBadgeClasses(direction: TradeVertical['direction']) {
  if (direction === 'EXPORT') return 'bg-[#E8F0F7] text-[#1A426E] border-[#C5D8EA]';
  if (direction === 'IMPORT') return 'bg-[#F8ECDA] text-[#7A4A0B] border-[#E7CEA3]';
  return 'bg-[#E2F2EC] text-[#0E5942] border-[#BBDED0]';
}

export function CatalogSection({
  mode,
  currency,
  t,
  onModeChange,
  onInspectVertical,
  onAddToCart,
  onAddToConsolidation,
  consolidatedPallets,
}: CatalogSectionProps) {
  const [filter, setFilter] = useState<FilterKey>('ALL');
  const [query, setQuery] = useState('');

  const filterLabels: Record<FilterKey, string> = {
    ALL: t.catalog.filters.all,
    EXPORT: t.catalog.filters.export,
    BOTH: t.catalog.filters.both,
    IMPORT: t.catalog.filters.import,
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VERTICALS.filter((v) => {
      const matchesFilter = filter === 'ALL' || v.direction === filter;
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        v.title.toLowerCase().includes(q) ||
        v.summary.toLowerCase().includes(q) ||
        v.hsRange.toLowerCase().includes(q) ||
        v.subProducts.some((p) => p.toLowerCase().includes(q)) ||
        v.keyMarkets.some((m) => m.toLowerCase().includes(q))
      );
    });
  }, [filter, query]);

  return (
    <section id="catalog" className="relative bg-alabaster text-ink py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-light-hairline">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[var(--accent)]">
              {t.catalog.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] tracking-[-0.02em] font-medium text-ink">
              {t.catalog.titleBefore}
              <em className="italic font-normal text-[var(--accent)]">{t.catalog.titleEm}</em>
              {t.catalog.titleAfter}
            </h2>
            <p className="mt-4 text-base text-ink-muted leading-relaxed">
              <strong className="font-semibold text-ink">
                {mode === 'B2B' ? t.catalog.viewingB2B : t.catalog.viewingB2C}
              </strong>{' '}
              ({t.catalog.inLabel} <strong className="font-mono text-sm text-ink">{currency}</strong>)
            </p>
          </div>

          <div
            role="group"
            aria-label="Switch B2B or B2C catalog view"
            className="inline-flex items-center self-start rounded-full border border-light-hairline bg-linen p-1"
          >
            {(['B2B', 'B2C'] as TradeMode[]).map((item) => {
              const active = mode === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => onModeChange(item)}
                  aria-pressed={active}
                  className={cn(
                    'relative px-4 py-2 rounded-full font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors',
                    active ? 'text-[var(--accent-ink)]' : 'text-ink-muted hover:text-ink'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="catalog-mode-pill"
                      className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-sm"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">
                    {item === 'B2B' ? t.nav.b2b : t.nav.b2c}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div
            role="group"
            aria-label="Filter verticals by trade direction"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setFilter(opt.key)}
                  aria-pressed={active}
                  className={cn(
                    'relative px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.12em] border transition-colors',
                    active
                      ? 'border-obsidian text-dark-ink'
                      : 'border-light-hairline bg-paper text-ink-muted hover:text-ink hover:border-ink/40'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="catalog-filter-pill"
                      className="absolute inset-0 rounded-full bg-obsidian"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {filterLabels[opt.key]}
                    <span className={active ? 'text-[var(--accent-bright)]' : 'text-ink-muted/75'}>
                      ({opt.count})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <search className="w-full lg:w-[340px]">
            <form onSubmit={(e) => e.preventDefault()} role="search" className="relative">
              <label htmlFor="vertical-search" className="visually-hidden">
                Search verticals, products, or HS codes
              </label>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="vertical-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.catalog.searchPlaceholder}
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                className="w-full min-h-11 rounded-full border border-light-hairline bg-paper pl-11 pr-4 text-sm text-ink placeholder:text-ink-muted/75 focus:outline-none focus:border-[var(--accent)]"
              />
            </form>
          </search>
        </div>

        <p aria-live="polite" className="visually-hidden">
          Showing {filtered.length} of {VERTICALS.length} trade verticals.
        </p>

        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-ink/25 bg-paper px-6 py-16 text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-linen text-[var(--accent)] mb-4">
                <Search className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-3xl text-ink font-medium">
                {t.catalog.noMatches}
              </h3>
              <p className="mt-2 max-w-md text-sm text-ink-muted">
                No vertical matched <span className="font-medium text-ink">&ldquo;{query}&rdquo;</span>{' '}
                under the active direction filter. Try &ldquo;basmati&rdquo;, &ldquo;brass&rdquo;,
                &ldquo;polymer&rdquo;, or reset filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilter('ALL');
                  setQuery('');
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-obsidian px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-dark-ink hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {t.catalog.resetFilters}
              </button>
            </motion.div>
          ) : (
            <motion.div layout className="catalog-grid">
              {filtered.map((vertical) => {
                const palletQty = consolidatedPallets[vertical.id] || 0;
                return (
                  <motion.article
                    key={vertical.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    data-cursor="VIEW"
                    className="catalog-card group"
                  >
                    <SpotlightCard
                      tilt
                      maxTilt={2}
                      spotlightColor={`${vertical.accentSwatch}24`}
                      className="h-full grid grid-rows-subgrid row-span-3 rounded-2xl border border-light-hairline bg-paper overflow-hidden transition-shadow duration-500 hover:shadow-[0_28px_65px_rgba(20,21,18,0.14)] hover:border-[var(--accent)]/60"
                    >
                    <div className="image-sheen relative aspect-[4/3] w-full bg-linen">
                      <Image
                        src={vertical.image}
                        alt={vertical.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 top-0 p-4 flex items-center justify-between gap-2 bg-gradient-to-b from-black/55 via-black/15 to-transparent">
                        <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-white drop-shadow-sm">
                          {vertical.index} / 07
                        </span>
                        <span
                          className={cn(
                            'rounded-full border px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em]',
                            directionBadgeClasses(vertical.direction)
                          )}
                        >
                          {vertical.tagLabel}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onInspectVertical(vertical)}
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-obsidian/80 backdrop-blur-md border border-white/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-dark-ink hover:border-[var(--accent-bright)] hover:text-[var(--accent-bright)] transition-colors"
                        aria-label={`Quick view spec sheet for ${vertical.title}`}
                      >
                        <FileText className="h-3 w-3" aria-hidden="true" />
                        {t.catalog.quickSpec}
                      </button>
                    </div>

                    <div className="p-6 pb-4 flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                          {vertical.hsRange}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] font-medium">
                          {mode === 'B2B' ? 'FOB / CIF / DDP' : 'Ready to Ship'}
                        </span>
                      </div>

                      <h3 className="font-serif text-[1.75rem] leading-[1.12] font-medium text-ink group-hover:text-[var(--accent)] transition-colors">
                        <Link
                          href={`/verticals/${vertical.id}`}
                          className="focus-visible:underline"
                        >
                          {vertical.title}
                        </Link>
                      </h3>

                      <p className="text-sm leading-[1.62] text-ink-muted">{vertical.summary}</p>

                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {vertical.subProducts.slice(0, 3).map((sub) => (
                          <span
                            key={sub}
                            className="rounded-md bg-linen px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                          >
                            {sub}
                          </span>
                        ))}
                        {vertical.subProducts.length > 3 && (
                          <span className="rounded-md bg-linen px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                            +{vertical.subProducts.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 flex flex-col justify-end gap-4">
                      <div className="rounded-xl border border-light-hairline bg-alabaster px-4 py-3 space-y-2 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                            {mode === 'B2B' ? t.catalog.moq : t.catalog.retailPack}
                          </span>
                          <span className="font-medium text-ink text-right">
                            {mode === 'B2B' ? vertical.b2bMoq : vertical.b2cPack}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 border-t border-light-hairline pt-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                            {mode === 'B2B' ? t.catalog.indicativeRate : t.catalog.samplePrice}
                          </span>
                          <span className="font-mono text-sm font-semibold text-[var(--accent)]">
                            {mode === 'B2B'
                              ? `${formatMoney(vertical.b2bPriceUSD, currency)} ${vertical.b2bUnit}`
                              : formatMoney(vertical.b2cPriceUSD, currency)}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        {mode === 'B2B' ? (
                          <button
                            type="button"
                            onClick={() => onAddToConsolidation(vertical)}
                            className="flex-1 min-h-11 rounded-full bg-obsidian text-dark-ink font-mono text-[11px] font-medium uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
                          >
                            {palletQty > 0 ? (
                              <>
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                {t.catalog.inLoad} ({palletQty})
                              </>
                            ) : (
                              <>
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                {t.catalog.addToContainer}
                              </>
                            )}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onAddToCart(vertical)}
                            className="flex-1 min-h-11 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] font-mono text-[11px] font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 hover:brightness-105 transition-[filter]"
                          >
                            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                            {t.catalog.addToCart}
                          </button>
                        )}

                        <Link
                          href={`/verticals/${vertical.id}`}
                          className="h-11 w-11 shrink-0 rounded-full border border-light-hairline bg-paper text-ink inline-flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                          aria-label={`Open full ${vertical.title} page`}
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                    </SpotlightCard>
                  </motion.article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
