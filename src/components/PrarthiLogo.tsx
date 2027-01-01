'use client';

import { cn } from '@/lib/utils';

interface PrarthiLogoProps {
  className?: string;
  showWordmark?: boolean;
  tagline?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Bespoke PRARTHI EXIM Brand Mark:
 * Chamfered octagonal brass seal enclosing meridian compass ticks + sculptural 'P' prow monogram
 */
export function PrarthiLogo({
  className,
  showWordmark = true,
  tagline = 'Global Trade House',
  size = 'md',
}: PrarthiLogoProps) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';

  return (
    <span className={cn('inline-flex items-center gap-3 shrink-0', className)}>
      <span
        className={cn(
          'relative flex items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-[1.04]',
          iconSize
        )}
      >
        <svg viewBox="0 0 48 48" className="h-full w-full" fill="none" aria-hidden="true">
          {/* Chamfered Octagonal Trade Seal */}
          <path
            d="M14.5 3.5h19L44.5 14.5v19L33.5 44.5h-19L3.5 33.5v-19L14.5 3.5Z"
            fill="var(--surface-logo, #0D0F0D)"
            stroke="var(--accent-bright)"
            strokeWidth="1.6"
          />
          {/* Subtle Inner Meridian Arc */}
          <path
            d="M24 8.5c5.8 0 10.5 6.9 10.5 15.5S29.8 39.5 24 39.5"
            stroke="var(--accent-bright)"
            strokeWidth="0.9"
            strokeOpacity="0.4"
            strokeDasharray="2 2.5"
          />
          {/* Cardinal Compass Ticks */}
          <line x1="24" y1="6.5" x2="24" y2="9.5" stroke="var(--accent-bright)" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="24" y1="38.5" x2="24" y2="41.5" stroke="var(--accent-bright)" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="6.5" y1="24" x2="9.5" y2="24" stroke="var(--accent-bright)" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="38.5" y1="24" x2="41.5" y2="24" stroke="var(--accent-bright)" strokeWidth="1.4" strokeLinecap="round" />
          {/* Sculptural P / Maritime Prow Monogram */}
          <path
            d="M15.5 35V13h10.8c5.2 0 8.5 2.8 8.5 7.2 0 4.4-3.3 7.2-8.5 7.2h-5.6V35h-5.2Zm5.2-11.9h5.2c2.3 0 3.7-1.1 3.7-2.9s-1.4-2.9-3.7-2.9h-5.2v5.8Z"
            fill="var(--accent-bright)"
          />
          {/* Horizon Export Spark Dot */}
          <circle cx="32.5" cy="32.5" r="2.6" fill="var(--accent-bright)" />
        </svg>
      </span>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-serif text-[1.28rem] sm:text-[1.45rem] font-semibold tracking-[0.07em] text-[var(--header-fg)]">
            PRARTHI{' '}
            <span className="italic font-normal text-[var(--accent-bright)]">Exim</span>
          </span>
          <span className="hidden sm:block font-mono text-[8.5px] tracking-[0.28em] uppercase text-[var(--header-muted)] mt-1">
            {tagline}
          </span>
        </span>
      )}
    </span>
  );
}
