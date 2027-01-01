'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import {
  type ContainerPreset,
  type CurrencyCode,
  type TradeMode,
  type TradeVertical,
} from '@/data/tradeData';
import { LOCALES, TRANSLATIONS, type LocaleCode } from '@/data/i18n';
import { SmoothScrollProvider } from './SmoothScrollProvider';
import { Header, type ThemeMode } from './Header';
import { Hero } from './Hero';
import { TradeMarquee } from './TradeMarquee';
import { ManifestoSection } from './ManifestoSection';
import { CatalogSection } from './CatalogSection';
import { ConsolidationBuilder } from './ConsolidationBuilder';
import { ProcessScrollytelling } from './ProcessScrollytelling';
import { ComplianceSection } from './ComplianceSection';
import { QuoteDialog } from './QuoteDialog';
import { VerticalSpecDialog } from './VerticalSpecDialog';
import { CartDrawer } from './CartDrawer';
import { Footer } from './Footer';
import { CustomCursor } from './CustomCursor';

export function TradeHubClient() {
  const [mode, setMode] = useState<TradeMode>('B2B');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [locale, setLocale] = useState<LocaleCode>('en');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [containerId, setContainerId] = useState<ContainerPreset['id']>('20FT');

  const t = TRANSLATIONS[locale];

  const [consolidatedPallets, setConsolidatedPallets] = useState<Record<string, number>>({
    'agro-food': 6,
    'handicrafts-decor': 3,
    'textiles-apparel': 2,
  });

  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);

  const [inspectedVertical, setInspectedVertical] = useState<TradeVertical | null>(null);

  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteSession, setQuoteSession] = useState(0);
  const [quoteContext, setQuoteContext] = useState('Request Quotation');
  const [quoteNotes, setQuoteNotes] = useState('');
  const [quoteCategory, setQuoteCategory] = useState<string | undefined>(undefined);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
  }, [mode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const loc = LOCALES.find((l) => l.code === locale) || LOCALES[0];
    document.documentElement.setAttribute('lang', loc.code);
    document.documentElement.setAttribute('dir', loc.dir);
  }, [locale]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleOpenQuote = useCallback(
    (context = 'General Trade Desk Inquiry', notes = '', category?: string) => {
      setQuoteContext(context);
      setQuoteNotes(notes);
      setQuoteCategory(category);
      setQuoteSession((s) => s + 1);
      setQuoteOpen(true);
    },
    []
  );

  const handlePalletChange = useCallback((verticalId: string, delta: number) => {
    setConsolidatedPallets((prev) => {
      const next = Math.max(0, (prev[verticalId] || 0) + delta);
      const updated = { ...prev };
      if (next === 0) delete updated[verticalId];
      else updated[verticalId] = next;
      return updated;
    });
  }, []);

  const handleAddToConsolidation = useCallback(
    (vertical: TradeVertical) => {
      handlePalletChange(vertical.id, 1);
      showToast(`Added 1 pallet of ${vertical.shortTitle} to your container load.`);
    },
    [handlePalletChange, showToast]
  );

  const handleUpdateCart = useCallback((id: string, delta: number) => {
    setCart((prev) => {
      const next = Math.max(0, (prev[id] || 0) + delta);
      const updated = { ...prev };
      if (next === 0) delete updated[id];
      else updated[id] = next;
      return updated;
    });
  }, []);

  const handleRemoveCart = useCallback((id: string) => {
    setCart((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  }, []);

  const handleAddToCart = useCallback(
    (vertical: TradeVertical) => {
      handleUpdateCart(vertical.id, 1);
      showToast(`Added ${vertical.shortTitle} sample pack to your cart.`);
    },
    [handleUpdateCart, showToast]
  );

  const cartCount = Object.values(cart).reduce((sum, n) => sum + n, 0);
  const rfqCount = Object.values(consolidatedPallets).reduce((sum, n) => sum + n, 0);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <div className="min-h-screen bg-alabaster text-ink">
          <CustomCursor />
          <Header
            mode={mode}
            onModeChange={(nextMode) => {
              setMode(nextMode);
              showToast(
                nextMode === 'B2B'
                  ? 'Switched to B2B Wholesale & Container Consolidation mode.'
                  : 'Switched to B2C Direct Retail & Sample Orders mode.'
              );
            }}
            currency={currency}
            onCurrencyChange={setCurrency}
            locale={locale}
            onLocaleChange={(nextLocale) => {
              setLocale(nextLocale);
              const cfg = LOCALES.find((l) => l.code === nextLocale);
              if (cfg) {
                setCurrency(cfg.suggestedCurrency);
                showToast(`${cfg.nativeName} (${cfg.country}) · ${cfg.suggestedCurrency}`);
              }
            }}
            theme={theme}
            onThemeChange={(nextTheme) => {
              setTheme(nextTheme);
              showToast(nextTheme === 'light' ? 'Switched to Light theme.' : 'Switched to Dark theme.');
            }}
            t={t}
            cartCount={cartCount}
            rfqCount={rfqCount}
            onOpenCart={() => setCartOpen(true)}
            onOpenQuote={(ctx) => handleOpenQuote(ctx)}
          />

          <main id="main-content" tabIndex={-1} className="outline-none">
            <Hero mode={mode} t={t} onOpenQuote={(ctx) => handleOpenQuote(ctx)} />
            <TradeMarquee />
            <ManifestoSection t={t} />
            <CatalogSection
              mode={mode}
              currency={currency}
              t={t}
              onModeChange={setMode}
              onInspectVertical={setInspectedVertical}
              onAddToCart={handleAddToCart}
              onAddToConsolidation={handleAddToConsolidation}
              consolidatedPallets={consolidatedPallets}
            />
            <ConsolidationBuilder
              currency={currency}
              t={t}
              containerId={containerId}
              onContainerChange={setContainerId}
              pallets={consolidatedPallets}
              onPalletChange={handlePalletChange}
              onApplyPresetLoad={(nextContainer, nextPallets) => {
                setContainerId(nextContainer);
                setConsolidatedPallets(nextPallets);
                showToast(`Loaded ${nextContainer} quick-mix container preset.`);
              }}
              onResetPallets={() => {
                setConsolidatedPallets({});
                showToast('Container allocation cleared.');
              }}
              onSubmitLoadQuote={(summary) =>
                handleOpenQuote(
                  'Consolidated Container Quote',
                  summary,
                  'Multi-Vertical Mixed Container'
                )
              }
            />
            <ProcessScrollytelling t={t} />
            <ComplianceSection
              theme={theme}
              t={t}
              onOpenQuote={(ctx) => handleOpenQuote(ctx)}
            />
          </main>

          <Footer t={t} onOpenQuote={(ctx) => handleOpenQuote(ctx)} />

          <VerticalSpecDialog
            vertical={inspectedVertical}
            mode={mode}
            currency={currency}
            onClose={() => setInspectedVertical(null)}
            onAddToConsolidation={handleAddToConsolidation}
            onAddToCart={handleAddToCart}
            onQuoteVertical={(v) =>
              handleOpenQuote(
                `${v.direction === 'IMPORT' ? 'Import Sourcing' : 'Export Quote'}: ${v.title}`,
                `Vertical: ${v.title} (${v.hsRange}) | MOQ: ${v.b2bMoq}`,
                v.title
              )
            }
          />

          <CartDrawer
            isOpen={cartOpen}
            mode={mode}
            currency={currency}
            cart={cart}
            consolidatedPallets={consolidatedPallets}
            onClose={() => setCartOpen(false)}
            onUpdateCart={handleUpdateCart}
            onRemoveCart={handleRemoveCart}
            onUpdatePallet={handlePalletChange}
            onProceedToQuote={(summary) =>
              handleOpenQuote(
                mode === 'B2C'
                  ? 'Sample Order Checkout Inquiry'
                  : 'Consolidated Container Proforma',
                summary,
                mode === 'B2B' ? 'Multi-Vertical Mixed Container' : undefined
              )
            }
          />

          <QuoteDialog
            key={quoteSession}
            isOpen={quoteOpen}
            contextTitle={quoteContext}
            prefillNotes={quoteNotes}
            prefillCategory={quoteCategory}
            onClose={() => setQuoteOpen(false)}
            onSubmitted={(refId, name) => showToast(`RFQ ${refId} logged for ${name}.`)}
          />

          <div
            role="status"
            aria-live="polite"
            className={`fixed bottom-5 right-5 z-[110] max-w-sm transition-all duration-300 ${
              toastMessage
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 translate-y-4 pointer-events-none'
            }`}
          >
            {toastMessage && (
              <div className="flex items-center gap-2.5 rounded-full border border-[var(--accent-border)] bg-obsidian/95 backdrop-blur-md px-5 py-3 text-xs font-medium text-dark-ink shadow-[0_18px_45px_rgba(0,0,0,0.4)]">
                <CheckCircle2
                  className="h-4 w-4 text-[var(--accent-bright)] shrink-0"
                  aria-hidden="true"
                />
                <span>{toastMessage}</span>
              </div>
            )}
          </div>
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
