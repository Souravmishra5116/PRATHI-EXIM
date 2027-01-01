'use client';

import React, { useActionState, useEffect, useId, useRef } from 'react';
import { X, CheckCircle2, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import { VERTICALS } from '@/data/tradeData';
import { submitQuoteAction, type QuoteActionState } from '@/app/actions/submitQuote';

interface QuoteDialogProps {
  isOpen: boolean;
  contextTitle: string;
  prefillNotes: string;
  prefillCategory?: string;
  onClose: () => void;
  onSubmitted: (refId: string, buyerName: string) => void;
}

const INITIAL_STATE: QuoteActionState = { status: 'idle' };

export function QuoteDialog({
  isOpen,
  contextTitle,
  prefillNotes,
  prefillCategory,
  onClose,
  onSubmitted,
}: QuoteDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const notifiedRef = useRef<string | null>(null);

  const [state, formAction, isPending] = useActionState(submitQuoteAction, INITIAL_STATE);

  const defaultTradeType = contextTitle.toLowerCase().includes('import')
    ? 'Import into India (Electronics / Polymers / Raw Material)'
    : contextTitle.toLowerCase().includes('sample') || contextTitle.toLowerCase().includes('b2c')
    ? 'B2C Direct Retail / Sample Evaluation Kit'
    : 'Export from India (FCL / LCL Consolidation)';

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
    if (
      state.status === 'success' &&
      state.referenceId &&
      notifiedRef.current !== state.referenceId
    ) {
      notifiedRef.current = state.referenceId;
      onSubmitted(state.referenceId, state.buyerName || 'Valued Partner');
    }
  }, [state, onSubmitted]);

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

  const syncAria = (el: EventTarget | null) => {
    if (
      !(
        el instanceof HTMLInputElement ||
        el instanceof HTMLSelectElement ||
        el instanceof HTMLTextAreaElement
      )
    ) {
      return;
    }
    const invalid = el.matches(':user-invalid');
    el.setAttribute('aria-invalid', invalid ? 'true' : 'false');
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (invalid) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  return (
    <dialog
      ref={dialogRef}
      className="editorial-modal"
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as React.DialogHTMLAttributes<HTMLDialogElement>)}
    >
      <div className="rounded-3xl border border-light-hairline bg-paper text-ink shadow-[0_40px_100px_rgba(0,0,0,0.48)] overflow-y-auto max-h-[90dvh]">
        <div className="flex items-start justify-between gap-4 border-b border-light-hairline px-6 sm:px-8 py-6 bg-alabaster">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">
              PRARTHI EXIM · Trade Desk (Server Validated)
            </p>
            <h1
              id={titleId}
              className="mt-1 font-serif text-3xl sm:text-[2.15rem] leading-tight font-medium text-ink"
            >
              {state.status === 'success' ? 'Quotation Logged' : contextTitle || 'Request Quotation'}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close quotation dialog"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-light-hairline bg-paper text-ink hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {state.status === 'success' && state.referenceId ? (
          <div className="px-6 sm:px-8 py-12 text-center" role="status" aria-live="polite">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E2F2EC] text-emerald-trade mb-5">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
              Reference Number
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold text-ink">{state.referenceId}</p>
            <p className="mt-4 mx-auto max-w-md text-sm leading-relaxed text-ink-muted">
              Thank you, <strong className="text-ink">{state.buyerName}</strong>. Your inquiry was
              validated by our Next.js Server Action. Connect CRM/email persistence in{' '}
              <code className="font-mono text-xs bg-linen px-1.5 py-0.5 rounded">
                src/app/actions/submitQuote.ts
              </code>{' '}
              before production launch.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="min-h-12 rounded-full bg-obsidian px-8 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-dark-ink hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
              >
                Return to Trade Hub
              </button>
            </div>
          </div>
        ) : (
          <form action={formAction} noValidate className="px-6 sm:px-8 py-6 space-y-5">
            <p className="text-sm text-ink-muted">
              Share your target port, volume, and specs. Validated via Zod Server Action before
              logging your RFQ.
            </p>

            {state.status === 'error' && state.message && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-900"
              >
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{state.message}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="rfq-trade-type"
                  className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink mb-1.5"
                >
                  Trade Direction
                </label>
                <select
                  id="rfq-trade-type"
                  name="tradeType"
                  defaultValue={defaultTradeType}
                  className="field-input"
                >
                  <option>Export from India (FCL / LCL Consolidation)</option>
                  <option>Import into India (Electronics / Polymers / Raw Material)</option>
                  <option>B2C Direct Retail / Sample Evaluation Kit</option>
                  <option>Private-Label OEM Partnership</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="rfq-category"
                  className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink mb-1.5"
                >
                  Primary Vertical
                </label>
                <select
                  id="rfq-category"
                  name="category"
                  defaultValue={prefillCategory || VERTICALS[0].title}
                  className="field-input"
                >
                  {VERTICALS.map((v) => (
                    <option key={v.id} value={v.title}>
                      {v.title}
                    </option>
                  ))}
                  <option value="Multi-Vertical Mixed Container">
                    Multi-Vertical Mixed Container
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="rfq-name"
                className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink mb-1"
              >
                Full Name or Company <span aria-hidden="true">*</span>
              </label>
              <span id="rfq-name-hint" className="block text-xs text-ink-muted mb-1.5">
                Example: Aarav Mehta, Horizon Foods LLC
              </span>
              <input
                id="rfq-name"
                name="buyerName"
                type="text"
                autoFocus
                required
                minLength={2}
                autoComplete="name"
                aria-invalid={state.fieldErrors?.buyerName ? 'true' : 'false'}
                aria-describedby="rfq-name-hint"
                data-error="rfq-name-error"
                onBlur={(e) => syncAria(e.currentTarget)}
                onChange={(e) => syncAria(e.currentTarget)}
                className="field-input"
              />
              <p
                id="rfq-name-error"
                className={state.fieldErrors?.buyerName ? 'flex items-center gap-1.5 text-red-700 text-xs mt-1.5' : 'field-error'}
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {state.fieldErrors?.buyerName ||
                    'Please enter your name or company name (at least 2 characters).'}
                </span>
              </p>
            </div>

            <div>
              <label
                htmlFor="rfq-contact"
                className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink mb-1"
              >
                Business Email or WhatsApp <span aria-hidden="true">*</span>
              </label>
              <span id="rfq-contact-hint" className="block text-xs text-ink-muted mb-1.5">
                Format: buyer@company.com or +91 / international number
              </span>
              <input
                id="rfq-contact"
                name="contact"
                type="text"
                required
                minLength={6}
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-invalid={state.fieldErrors?.contact ? 'true' : 'false'}
                aria-describedby="rfq-contact-hint"
                data-error="rfq-contact-error"
                onBlur={(e) => syncAria(e.currentTarget)}
                onChange={(e) => syncAria(e.currentTarget)}
                className="field-input"
              />
              <p
                id="rfq-contact-error"
                className={state.fieldErrors?.contact ? 'flex items-center gap-1.5 text-red-700 text-xs mt-1.5' : 'field-error'}
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {state.fieldErrors?.contact ||
                    'Please provide a valid business email or WhatsApp phone number.'}
                </span>
              </p>
            </div>

            <div>
              <label
                htmlFor="rfq-notes"
                className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink mb-1"
              >
                Requirement Details
              </label>
              <span id="rfq-notes-hint" className="block text-xs text-ink-muted mb-1.5">
                Include destination port, Incoterms (FOB/CIF/DDP), quantity, or private-label specs.
              </span>
              <textarea
                id="rfq-notes"
                name="notes"
                rows={3}
                defaultValue={prefillNotes}
                aria-describedby="rfq-notes-hint"
                className="field-input resize-y"
              />
            </div>

            <div className="pt-2 flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="min-h-12 rounded-full border border-light-hairline px-6 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink hover:border-ink/50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="flex-1 min-h-12 rounded-full bg-obsidian text-dark-ink font-mono text-[11px] font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] disabled:opacity-60 transition-colors"
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Validating...
                  </>
                ) : (
                  <>
                    Submit Quotation Request
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
