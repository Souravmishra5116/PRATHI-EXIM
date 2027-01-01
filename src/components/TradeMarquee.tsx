'use client';

import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { MARQUEE_ITEMS } from '@/data/tradeData';

export function TradeMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="relative bg-[var(--band-dark-alt)] border-y border-dark-hairline py-4 sm:py-5 overflow-hidden transition-colors duration-300"
      aria-label="Key trade capabilities"
    >
      <div className="flex items-center">
        <div className="relative z-10 ps-4 sm:ps-6 pe-3 bg-[var(--band-dark-alt)] shrink-0 transition-colors duration-300">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play ticker' : 'Pause ticker'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--header-border)] bg-[var(--band-dark-card)] text-[var(--accent-bright)] hover:border-[var(--accent-bright)] transition-colors"
          >
            {paused ? (
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="overflow-hidden flex-1" dir="ltr">
          <div className="marquee-track items-center gap-10 pr-10" data-paused={paused}>
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-10 shrink-0"
                aria-hidden={idx >= MARQUEE_ITEMS.length}
              >
                <span className="font-serif italic text-2xl sm:text-3xl tracking-[-0.01em] text-[var(--band-dark-fg)]/90 whitespace-nowrap">
                  {item}
                </span>
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-bright)] shrink-0"
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
