'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check, Globe2 } from 'lucide-react';
import { CURRENCIES, type CurrencyCode } from '@/data/tradeData';
import { LOCALES, type LocaleCode } from '@/data/i18n';
import { cn } from '@/lib/utils';

interface CurrencyDropdownProps {
  value: CurrencyCode;
  onChange: (code: CurrencyCode) => void;
  align?: 'start' | 'end';
}

export function CurrencyDropdown({ value, onChange, align = 'end' }: CurrencyDropdownProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const current = CURRENCIES[value];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Currency: ${current.code} (${current.label})`}
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--header-border)] bg-[var(--header-pill-bg)] px-3 font-mono text-[11px] font-medium text-[var(--header-fg)] hover:border-[var(--accent-bright)] transition-colors whitespace-nowrap"
      >
        <span className="text-[var(--accent-bright)] font-semibold">{current.symbol.trim()}</span>
        <span>{current.code}</span>
        <ChevronDown
          className={cn('h-3 w-3 text-[var(--header-muted)] transition-transform duration-200', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label="Select currency"
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'absolute top-[calc(100%+10px)] z-50 w-56 rounded-2xl border border-[var(--dropdown-border)] bg-[var(--dropdown-bg)] backdrop-blur-xl p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.28)]',
              align === 'end' ? 'end-0' : 'start-0'
            )}
          >
            {Object.values(CURRENCIES).map((curr) => {
              const selected = curr.code === value;
              return (
                <li key={curr.code} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(curr.code);
                      setOpen(false);
                    }}
                    className={cn(
                      'w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition-colors',
                      selected
                        ? 'bg-[var(--accent-soft)] text-[var(--dropdown-fg)]'
                        : 'text-[var(--dropdown-muted)] hover:bg-[var(--dropdown-hover)] hover:text-[var(--dropdown-fg)]'
                    )}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--dropdown-border)] font-mono text-xs font-semibold text-[var(--accent)]">
                        {curr.symbol.trim()}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-xs font-semibold text-[var(--dropdown-fg)]">
                          {curr.code}
                        </span>
                        <span className="block text-[10px] text-[var(--dropdown-muted)] truncate">
                          {curr.region}
                        </span>
                      </span>
                    </span>
                    {selected && <Check className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

interface LanguageDropdownProps {
  value: LocaleCode;
  onChange: (code: LocaleCode) => void;
  align?: 'start' | 'end';
}

export function LanguageDropdown({ value, onChange, align = 'end' }: LanguageDropdownProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const current = LOCALES.find((l) => l.code === value) || LOCALES[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${current.nativeName} (${current.country})`}
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--header-border)] bg-[var(--header-pill-bg)] px-3 font-mono text-[11px] font-medium text-[var(--header-fg)] hover:border-[var(--accent-bright)] transition-colors whitespace-nowrap"
      >
        <Globe2 className="h-3.5 w-3.5 text-[var(--accent-bright)] shrink-0" aria-hidden="true" />
        <span>{current.short}</span>
        <ChevronDown
          className={cn('h-3 w-3 text-[var(--header-muted)] transition-transform duration-200', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label="Select language and region"
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'absolute top-[calc(100%+10px)] z-50 w-60 rounded-2xl border border-[var(--dropdown-border)] bg-[var(--dropdown-bg)] backdrop-blur-xl p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.28)]',
              align === 'end' ? 'end-0' : 'start-0'
            )}
          >
            {LOCALES.map((loc) => {
              const selected = loc.code === value;
              return (
                <li key={loc.code} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(loc.code);
                      setOpen(false);
                    }}
                    className={cn(
                      'w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition-colors',
                      selected
                        ? 'bg-[var(--accent-soft)] text-[var(--dropdown-fg)]'
                        : 'text-[var(--dropdown-muted)] hover:bg-[var(--dropdown-hover)] hover:text-[var(--dropdown-fg)]'
                    )}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--dropdown-border)] font-mono text-[10px] font-semibold text-[var(--accent)]">
                        {loc.short}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-[var(--dropdown-fg)]">
                          {loc.nativeName}
                        </span>
                        <span className="block font-mono text-[9.5px] text-[var(--dropdown-muted)] truncate">
                          {loc.country} · {loc.suggestedCurrency}
                        </span>
                      </span>
                    </span>
                    {selected && <Check className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
