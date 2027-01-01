'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, ShoppingBag, PackageCheck, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { type CurrencyCode, type TradeMode } from '@/data/tradeData';
import { type LocaleCode, type TranslationPack } from '@/data/i18n';
import { cn } from '@/lib/utils';
import { MagneticButton } from './MagneticButton';
import { PrarthiLogo } from './PrarthiLogo';
import { CurrencyDropdown, LanguageDropdown } from './HeaderSelectors';

export type ThemeMode = 'dark' | 'light';

interface HeaderProps {
  mode: TradeMode;
  onModeChange: (mode: TradeMode) => void;
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  locale: LocaleCode;
  onLocaleChange: (locale: LocaleCode) => void;
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  t: TranslationPack;
  cartCount: number;
  rfqCount: number;
  onOpenCart: () => void;
  onOpenQuote: (context?: string) => void;
}

export function Header({
  mode,
  onModeChange,
  currency,
  onCurrencyChange,
  locale,
  onLocaleChange,
  theme,
  onThemeChange,
  t,
  cartCount,
  rfqCount,
  onOpenCart,
  onOpenQuote,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const mobileDialogRef = useRef<HTMLDialogElement>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  const navLinks = [
    { href: '#catalog', label: t.nav.verticals },
    { href: '#consolidation', label: t.nav.consolidation },
    { href: '#process', label: t.nav.process },
    { href: '#compliance', label: t.nav.compliance },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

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
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const trayCount = mode === 'B2C' ? cartCount : rfqCount;

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <header
        style={{
          backgroundColor: scrolled ? 'var(--header-bg)' : undefined,
        }}
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-all duration-300',
          scrolled
            ? 'backdrop-blur-xl border-b border-[var(--header-border)] py-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.16)]'
            : theme === 'light'
            ? 'bg-gradient-to-b from-[#F5F2EB]/92 via-[#F5F2EB]/65 to-transparent border-b border-transparent py-4'
            : 'bg-gradient-to-b from-obsidian/88 via-obsidian/52 to-transparent border-b border-transparent py-4'
        )}
      >
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Bespoke Brand Seal Logo + Wordmark */}
          <Link href="/" className="group shrink-0" aria-label="PRARTHI EXIM home">
            <PrarthiLogo tagline={t.tagline} />
          </Link>

          {/* Primary Navigation (Desktop) */}
          <nav aria-label="Primary" className="hidden 2xl:flex items-center gap-7 xl:flex xl:gap-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--header-muted)] hover:text-[var(--header-fg)] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Controls Cluster */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* B2B / B2C Toggle */}
            <div
              role="group"
              aria-label="Catalog pricing mode"
              className="hidden lg:flex items-center rounded-full border border-[var(--header-border)] bg-[var(--header-pill-bg)] p-0.5"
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
                      'relative px-3 py-1.5 rounded-full font-mono text-[10px] font-medium uppercase tracking-[0.12em] transition-colors whitespace-nowrap',
                      active
                        ? 'text-[var(--accent-ink)]'
                        : 'text-[var(--header-muted)] hover:text-[var(--header-fg)]'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="header-mode-pill"
                        className="absolute inset-0 rounded-full bg-[var(--accent-bright)] shadow-sm"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{item === 'B2B' ? t.nav.b2b : t.nav.b2c}</span>
                  </button>
                );
              })}
            </div>

            {/* Custom Language / Country Dropdown */}
            <div className="hidden md:block">
              <LanguageDropdown value={locale} onChange={onLocaleChange} />
            </div>

            {/* Custom Currency Dropdown */}
            <div className="hidden sm:block">
              <CurrencyDropdown value={currency} onChange={onCurrencyChange} />
            </div>

            {/* Light / Dark Theme Switch */}
            <button
              type="button"
              onClick={() => onThemeChange(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? t.nav.lightMode : t.nav.darkMode}
              title={theme === 'dark' ? t.nav.lightMode : t.nav.darkMode}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--header-border)] bg-[var(--header-pill-bg)] text-[var(--accent-bright)] hover:border-[var(--accent-bright)] transition-colors"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            {/* Cart / RFQ Tray */}
            <button
              type="button"
              onClick={onOpenCart}
              className="relative flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-full border border-[var(--header-border)] bg-[var(--header-pill-bg)] px-2.5 sm:px-3 text-[var(--header-fg)] hover:border-[var(--accent-bright)] transition-colors"
              aria-label={
                mode === 'B2C'
                  ? `Open sample cart (${cartCount} items)`
                  : `Open RFQ shortlist (${rfqCount} pallets)`
              }
            >
              {mode === 'B2C' ? (
                <ShoppingBag className="h-4 w-4 text-[var(--accent-bright)]" aria-hidden="true" />
              ) : (
                <PackageCheck className="h-4 w-4 text-[var(--accent-bright)]" aria-hidden="true" />
              )}
              <span className="hidden xl:inline font-mono text-[10px] uppercase tracking-[0.12em]">
                {mode === 'B2C' ? t.nav.cart : t.nav.rfq}
              </span>
              {trayCount > 0 && (
                <motion.span
                  key={trayCount}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 460, damping: 20 }}
                  className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent-bright)] px-1 font-mono text-[10px] font-semibold text-[var(--accent-ink)]"
                >
                  {trayCount}
                </motion.span>
              )}
            </button>

            {/* Primary Quote Button */}
            <MagneticButton
              onClick={() => onOpenQuote('General Trade Desk Inquiry')}
              className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[var(--accent-bright)] px-4 h-9 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)] hover:brightness-105 transition-[filter] whitespace-nowrap"
            >
              {t.nav.quote}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </MagneticButton>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => mobileDialogRef.current?.showModal()}
              className="xl:hidden flex h-9 w-9 items-center justify-center rounded-full border border-[var(--header-border)] bg-[var(--header-pill-bg)] text-[var(--header-fg)] hover:border-[var(--accent-bright)] transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Live Scroll Progress Brass Hairline */}
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="absolute bottom-0 inset-x-0 h-[1.5px] origin-left bg-gradient-to-r from-[var(--accent)] via-[var(--accent-bright)] to-[var(--accent)] pointer-events-none"
          aria-hidden="true"
        />
      </header>

      {/* Mobile Navigation Drawer */}
      <dialog
        ref={mobileDialogRef}
        className="editorial-drawer"
        aria-labelledby="mobile-nav-title"
        {...({ closedby: 'any' } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      >
        <div className="h-full bg-[var(--band-dark-bg)] text-[var(--band-dark-fg)] border-s border-dark-hairline p-6 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-dark-hairline">
              <h1 id="mobile-nav-title" className="font-serif text-xl font-semibold">
                <PrarthiLogo size="sm" tagline={t.tagline} />
              </h1>
              <button
                type="button"
                onClick={() => mobileDialogRef.current?.close()}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--header-border)] text-[var(--header-fg)] hover:border-[var(--accent-bright)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--band-dark-muted)] mb-2">
                  {t.nav.language}
                </p>
                <LanguageDropdown value={locale} onChange={onLocaleChange} align="start" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--band-dark-muted)] mb-2">
                  {t.nav.currency}
                </p>
                <CurrencyDropdown value={currency} onChange={onCurrencyChange} align="end" />
              </div>
            </div>

            <div className="mt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--band-dark-muted)] mb-2">
                Mode
              </p>
              <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-[var(--band-dark-pill-bg)] border border-dark-hairline">
                {(['B2B', 'B2C'] as TradeMode[]).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => onModeChange(item)}
                    aria-pressed={mode === item}
                    className={cn(
                      'py-2.5 rounded-full font-mono text-[11px] uppercase tracking-[0.14em] font-medium transition-colors',
                      mode === item
                        ? 'bg-[var(--accent-bright)] text-[var(--accent-ink)]'
                        : 'text-[var(--band-dark-muted)] hover:text-[var(--band-dark-fg)]'
                    )}
                  >
                    {item === 'B2B' ? t.nav.b2b : t.nav.b2c}
                  </button>
                ))}
              </div>
            </div>

            <nav aria-label="Mobile" className="mt-8 flex flex-col">
              {navLinks.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => mobileDialogRef.current?.close()}
                  className="flex items-center justify-between py-4 border-b border-dark-hairline font-serif text-3xl text-[var(--band-dark-fg)] hover:text-[var(--accent-bright)] transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[var(--band-dark-muted)]">0{idx + 1}</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-8 space-y-3">
            <button
              type="button"
              onClick={() => {
                mobileDialogRef.current?.close();
                onOpenQuote('General Trade Desk Inquiry');
              }}
              className="w-full min-h-12 rounded-full bg-[var(--accent-bright)] text-[var(--accent-ink)] font-mono text-xs font-semibold uppercase tracking-[0.16em]"
            >
              {t.nav.quote}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
