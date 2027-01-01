'use client';

import React, { useEffect, useId, useRef } from 'react';
import Image from 'next/image';
import { X, Minus, Plus, Trash2, ShoppingBag, PackageCheck, ArrowRight } from 'lucide-react';
import {
  formatMoney,
  VERTICALS,
  type CurrencyCode,
  type TradeMode,
} from '@/data/tradeData';

interface CartDrawerProps {
  isOpen: boolean;
  mode: TradeMode;
  currency: CurrencyCode;
  cart: Record<string, number>;
  consolidatedPallets: Record<string, number>;
  onClose: () => void;
  onUpdateCart: (id: string, delta: number) => void;
  onRemoveCart: (id: string) => void;
  onUpdatePallet: (id: string, delta: number) => void;
  onProceedToQuote: (summary: string) => void;
}

export function CartDrawer({
  isOpen,
  mode,
  currency,
  cart,
  consolidatedPallets,
  onClose,
  onUpdateCart,
  onRemoveCart,
  onUpdatePallet,
  onProceedToQuote,
}: CartDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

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

  const activeItems = VERTICALS.filter((v) =>
    mode === 'B2C' ? (cart[v.id] || 0) > 0 : (consolidatedPallets[v.id] || 0) > 0
  );

  const subtotalUSD = activeItems.reduce((sum, v) => {
    if (mode === 'B2C') return sum + (cart[v.id] || 0) * v.b2cPriceUSD;
    return sum + (consolidatedPallets[v.id] || 0) * v.palletEstUSD;
  }, 0);

  const totalCbm = activeItems.reduce(
    (sum, v) => sum + (consolidatedPallets[v.id] || 0) * v.palletCbm,
    0
  );

  const handleCheckout = () => {
    const lineSummary = activeItems
      .map((v) => {
        const qty = mode === 'B2C' ? cart[v.id] : consolidatedPallets[v.id];
        return mode === 'B2C'
          ? `${qty}x ${v.shortTitle} (${v.b2cPack})`
          : `${qty}x pallet ${v.shortTitle}`;
      })
      .join(', ');
    const fullNote =
      mode === 'B2C'
        ? `B2C Sample Order (${formatMoney(subtotalUSD, currency)}): ${lineSummary}`
        : `B2B Consolidated RFQ (~${totalCbm.toFixed(1)} CBM, ${formatMoney(
            subtotalUSD,
            currency
          )} FOB): ${lineSummary}`;
    dialogRef.current?.close();
    onProceedToQuote(fullNote);
  };

  return (
    <dialog
      ref={dialogRef}
      className="editorial-drawer"
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as React.DialogHTMLAttributes<HTMLDialogElement>)}
    >
      <div className="h-full bg-paper text-ink border-l border-light-hairline flex flex-col">
        <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-light-hairline bg-alabaster">
          <div className="flex items-center gap-2.5">
            {mode === 'B2C' ? (
              <ShoppingBag className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            ) : (
              <PackageCheck className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            )}
            <h1 id={titleId} className="font-serif text-2xl font-medium text-ink">
              {mode === 'B2C' ? 'Sample Cart' : 'B2B RFQ Shortlist'}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close drawer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-light-hairline bg-paper text-ink hover:border-[var(--accent)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {activeItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-linen text-[var(--accent)] mb-4">
                {mode === 'B2C' ? (
                  <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <PackageCheck className="h-6 w-6" aria-hidden="true" />
                )}
              </div>
              <h2 className="font-serif text-2xl font-medium text-ink">
                {mode === 'B2C' ? 'Your sample cart is empty' : 'No pallets allocated yet'}
              </h2>
              <p className="mt-2 max-w-xs text-sm text-ink-muted">
                {mode === 'B2C'
                  ? 'Add retail packs or buyer evaluation kits from the 7 trade verticals.'
                  : 'Add export pallets from the catalog or Container Consolidation Studio.'}
              </p>
            </div>
          ) : (
            activeItems.map((v) => {
              const qty = mode === 'B2C' ? cart[v.id] || 0 : consolidatedPallets[v.id] || 0;
              const lineUSD = qty * (mode === 'B2C' ? v.b2cPriceUSD : v.palletEstUSD);
              return (
                <div
                  key={v.id}
                  className="flex gap-3.5 rounded-2xl border border-light-hairline bg-alabaster p-3"
                >
                  <div className="relative h-20 w-24 rounded-xl overflow-hidden shrink-0 bg-linen">
                    <Image
                      src={v.image}
                      alt={v.imageAlt}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-serif text-lg font-medium text-ink leading-tight truncate">
                          {v.shortTitle}
                        </h3>
                        <p className="font-mono text-[10px] text-ink-muted truncate">
                          {mode === 'B2C' ? v.b2cPack : `${v.palletCbm} CBM / pallet`}
                        </p>
                      </div>
                      {mode === 'B2C' && (
                        <button
                          type="button"
                          onClick={() => onRemoveCart(v.id)}
                          aria-label={`Remove ${v.title} from cart`}
                          className="text-ink-muted hover:text-red-700 p-1"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center gap-1 rounded-full border border-light-hairline bg-paper p-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            mode === 'B2C' ? onUpdateCart(v.id, -1) : onUpdatePallet(v.id, -1)
                          }
                          aria-label={`Decrease quantity for ${v.shortTitle}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-linen"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs font-semibold">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            mode === 'B2C' ? onUpdateCart(v.id, 1) : onUpdatePallet(v.id, 1)
                          }
                          aria-label={`Increase quantity for ${v.shortTitle}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-linen"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="font-mono text-xs font-semibold text-ink">
                        {formatMoney(lineUSD, currency)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {activeItems.length > 0 && (
          <div className="border-t border-light-hairline bg-alabaster px-6 py-5 space-y-3">
            {mode === 'B2B' && (
              <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted">
                <span>Total Load Volume</span>
                <span className="font-semibold text-ink">{totalCbm.toFixed(1)} CBM</span>
              </div>
            )}
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                {mode === 'B2C' ? 'Sample Subtotal' : 'Est. FOB Value'} ({currency})
              </span>
              <span className="font-serif text-3xl font-medium text-ink">
                {formatMoney(subtotalUSD, currency)}
              </span>
            </div>
            <p className="text-[11px] text-ink-muted">
              Final freight &amp; customs duties confirmed by our trade desk prior to payment.
            </p>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full min-h-12 rounded-full bg-obsidian text-dark-ink font-mono text-[11px] font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
            >
              {mode === 'B2C' ? 'Proceed to Sample Inquiry' : 'Request Consolidated Proforma'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
