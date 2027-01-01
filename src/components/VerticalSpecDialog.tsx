'use client';

import React, { useEffect, useId, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  X,
  CheckCircle2,
  Package,
  FileCheck,
  Globe2,
  ShoppingBag,
  Plus,
  ExternalLink,
} from 'lucide-react';
import {
  formatMoney,
  type CurrencyCode,
  type TradeMode,
  type TradeVertical,
} from '@/data/tradeData';

interface VerticalSpecDialogProps {
  vertical: TradeVertical | null;
  mode: TradeMode;
  currency: CurrencyCode;
  onClose: () => void;
  onAddToConsolidation: (v: TradeVertical) => void;
  onAddToCart: (v: TradeVertical) => void;
  onQuoteVertical: (v: TradeVertical) => void;
}

export function VerticalSpecDialog({
  vertical,
  mode,
  currency,
  onClose,
  onAddToConsolidation,
  onAddToCart,
  onQuoteVertical,
}: VerticalSpecDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (vertical && !dialog.open) {
      dialog.showModal();
    } else if (!vertical && dialog.open) {
      dialog.close();
    }
  }, [vertical]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    let cleanupPointer = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupPointer = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupPointer();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="editorial-modal"
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as React.DialogHTMLAttributes<HTMLDialogElement>)}
    >
      {vertical && (
        <div className="rounded-3xl border border-light-hairline bg-paper text-ink shadow-[0_40px_100px_rgba(0,0,0,0.48)] overflow-y-auto max-h-[90dvh]">
          <div className="relative aspect-[16/9] w-full bg-obsidian overflow-hidden">
            <Image
              src={vertical.image}
              alt={vertical.imageAlt}
              fill
              fetchPriority="low"
              sizes="(max-width: 768px) 94vw, 680px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/35 to-transparent" />
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close specification sheet"
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-obsidian/70 backdrop-blur-md text-dark-ink hover:border-brass-light hover:text-brass-light transition-colors"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="absolute bottom-5 left-6 right-6 text-dark-ink">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-brass-light">
                <span>{vertical.index} / 07</span>
                <span>·</span>
                <span>{vertical.hsRange}</span>
                <span>·</span>
                <span>{vertical.tagLabel}</span>
              </div>
              <h1
                id={titleId}
                className="mt-1 font-serif text-3xl sm:text-4xl font-medium leading-tight"
              >
                {vertical.title}
              </h1>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <p className="text-sm sm:text-base leading-relaxed text-ink-muted">{vertical.summary}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-2xl border border-light-hairline bg-alabaster p-4">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-muted">
                  {mode === 'B2B' ? 'Minimum Order' : 'Sample Pack'}
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {mode === 'B2B' ? vertical.b2bMoq : vertical.b2cPack}
                </p>
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-muted">
                  Indicative Rate ({currency})
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[var(--accent)]">
                  {mode === 'B2B'
                    ? `${formatMoney(vertical.b2bPriceUSD, currency)} ${vertical.b2bUnit}`
                    : formatMoney(vertical.b2cPriceUSD, currency)}
                </p>
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-muted">
                  Lead / Shelf Spec
                </p>
                <p className="mt-1 text-sm font-medium text-ink">{vertical.shelfOrLead}</p>
              </div>
            </div>

            <div>
              <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink mb-2.5 flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                Core Product Lines
              </h2>
              <div className="flex flex-wrap gap-2">
                {vertical.subProducts.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-light-hairline bg-linen px-3 py-1 text-xs font-medium text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-light-hairline">
              <div>
                <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink mb-2.5 flex items-center gap-2">
                  <Package className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  Sea-Ready Packaging
                </h2>
                <ul className="space-y-1.5 text-xs text-ink-muted">
                  {vertical.packagingOptions.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1 w-1 rounded-full bg-[var(--accent)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink mb-2.5 flex items-center gap-2">
                  <FileCheck className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  Compliance &amp; Lab Docs
                </h2>
                <ul className="space-y-1.5 text-xs text-ink-muted">
                  {vertical.complianceDocs.map((doc) => (
                    <li key={doc} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1 w-1 rounded-full bg-[var(--accent)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-light-hairline">
              <div className="flex flex-wrap items-center gap-2">
                <Globe2 className="h-4 w-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  Lanes:
                </span>
                {vertical.keyMarkets.map((m) => (
                  <span key={m} className="font-mono text-[11px] font-medium text-ink">
                    {m}
                  </span>
                ))}
              </div>
              <Link
                href={`/verticals/${vertical.id}`}
                className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] hover:underline"
              >
                Full Vertical Page
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>

            <div className="pt-3 flex flex-col sm:flex-row gap-3">
              {mode === 'B2B' ? (
                <button
                  type="button"
                  onClick={() => {
                    onAddToConsolidation(vertical);
                    dialogRef.current?.close();
                  }}
                  className="flex-1 min-h-12 rounded-full bg-obsidian text-dark-ink font-mono text-[11px] font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Add Pallet to Load
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(vertical);
                    dialogRef.current?.close();
                  }}
                  className="flex-1 min-h-12 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] font-mono text-[11px] font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 hover:brightness-105 transition-[filter]"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  Add Sample to Cart
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  dialogRef.current?.close();
                  onQuoteVertical(vertical);
                }}
                className="flex-1 min-h-12 rounded-full border border-obsidian bg-transparent text-ink font-mono text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-obsidian hover:text-dark-ink transition-colors"
              >
                Request Custom Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
