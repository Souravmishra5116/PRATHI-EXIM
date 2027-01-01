'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { TranslationPack } from '@/data/i18n';
import { PrarthiLogo } from './PrarthiLogo';

interface FooterProps {
  t: TranslationPack;
  onOpenQuote: (context?: string) => void;
}

export function Footer({ t, onOpenQuote }: FooterProps) {
  return (
    <footer className="relative bg-[var(--band-dark-bg)] text-[var(--band-dark-fg)] overflow-hidden border-t border-dark-hairline transition-colors duration-300">
      <div className="film-grain" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 border-b border-dark-hairline">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--accent-bright)]">
              {t.footer.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.3rem,5vw,4.3rem)] leading-[1.02] font-medium">
              {t.footer.titleBefore}
              <em className="italic font-normal text-[var(--accent-bright)]">{t.footer.titleEm}</em>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenQuote('New Export / Import Partnership RFQ')}
            className="self-start lg:self-end inline-flex items-center gap-2 rounded-full bg-[var(--accent-bright)] px-8 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)] hover:brightness-105 transition-[filter]"
          >
            {t.footer.cta}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14 border-b border-dark-hairline">
          <div>
            <PrarthiLogo tagline={t.tagline} />
            <p className="mt-4 text-sm leading-relaxed text-[var(--band-dark-muted)] max-w-xs">
              {t.footer.desc}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-bright)] mb-4">
              {t.footer.colExport}
            </h3>
            <ul className="space-y-2 text-sm text-[var(--band-dark-muted)]">
              <li><Link href="/verticals/agro-food" className="hover:text-[var(--band-dark-fg)] transition-colors">Agro, Rice &amp; Spices</Link></li>
              <li><Link href="/verticals/textiles-apparel" className="hover:text-[var(--band-dark-fg)] transition-colors">Textiles &amp; Private-Label OEM</Link></li>
              <li><Link href="/verticals/handicrafts-decor" className="hover:text-[var(--band-dark-fg)] transition-colors">Handicrafts, Brass &amp; Pooja</Link></li>
              <li><Link href="/verticals/leather-footwear" className="hover:text-[var(--band-dark-fg)] transition-colors">Leather Goods &amp; Footwear</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-bright)] mb-4">
              {t.footer.colImport}
            </h3>
            <ul className="space-y-2 text-sm text-[var(--band-dark-muted)]">
              <li><Link href="/verticals/electronics-plastics" className="hover:text-[var(--band-dark-fg)] transition-colors">Electronics &amp; LED Optics</Link></li>
              <li><Link href="/verticals/electronics-plastics" className="hover:text-[var(--band-dark-fg)] transition-colors">Engineering Polymers &amp; Resins</Link></li>
              <li><Link href="/verticals/engineering-auto" className="hover:text-[var(--band-dark-fg)] transition-colors">CNC &amp; Automotive Spares</Link></li>
              <li><Link href="/verticals/chemicals-pharma" className="hover:text-[var(--band-dark-fg)] transition-colors">Chemicals, Pharma &amp; Ayurveda</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-bright)] mb-4">
              {t.footer.colPorts}
            </h3>
            <ul className="space-y-2 text-sm text-[var(--band-dark-muted)]">
              <li>India: Nhava Sheva (INNSA) · Mundra (INMUN)</li>
              <li>Corridors: UAE · EU · UK · USA · ASEAN · AU</li>
              <li>Terms: FOB · CIF · CFR · DDP · Air Cargo</li>
              <li>SLA: 24-hour RFQ &amp; CoA dispatch</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--band-dark-muted)]">
          <p>{t.footer.rights}</p>
          <p>IEC · APEDA · Spices Board · FSSAI · AEO</p>
        </div>
      </div>

      <div
        className="pointer-events-none select-none overflow-hidden leading-none pt-2"
        aria-hidden="true"
      >
        <p
          style={{ color: 'var(--watermark-color)' }}
          className="font-serif font-medium text-center text-[clamp(4rem,15.5vw,16rem)] tracking-[-0.04em] leading-[0.78] whitespace-nowrap transition-colors duration-300"
        >
          PRARTHI EXIM
        </p>
      </div>
    </footer>
  );
}
