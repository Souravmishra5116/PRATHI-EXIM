import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CheckCircle2, FileCheck, Globe2, Package } from 'lucide-react';
import { formatMoney, VERTICALS } from '@/data/tradeData';

export function generateStaticParams() {
  return VERTICALS.map((v) => ({ id: v.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const vertical = VERTICALS.find((v) => v.id === id);
  if (!vertical) return { title: 'Vertical Not Found' };

  return {
    title: `${vertical.title} (${vertical.hsRange})`,
    description: vertical.summary,
  };
}

export default async function VerticalDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vertical = VERTICALS.find((v) => v.id === id);

  if (!vertical) {
    notFound();
  }

  const others = VERTICALS.filter((v) => v.id !== vertical.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-alabaster text-ink">
      {/* Editorial Dark Hero */}
      <header className="relative bg-obsidian text-dark-ink overflow-hidden border-b border-dark-hairline">
        <div className="absolute inset-0 z-0 opacity-45" aria-hidden="true">
          <Image
            src={vertical.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(10,11,10,0.72) 0%, rgba(10,11,10,0.82) 55%, rgba(10,11,10,0.98) 100%)',
            }}
          />
          <div className="film-grain" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-8 pb-16 sm:pb-24">
          <div className="flex items-center justify-between gap-4 pb-12">
            <Link
              href="/#catalog"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-obsidian/60 backdrop-blur-md px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-dark-ink hover:border-brass-light hover:text-brass-light transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All 7 Verticals
            </Link>

            <Link
              href="/"
              className="font-serif text-xl sm:text-2xl font-semibold text-dark-ink tracking-[0.05em]"
            >
              PRARTHI <span className="italic font-normal text-brass-light">Exim</span>
            </Link>
          </div>

          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-brass-light mb-5">
              <span>{vertical.index} / 07</span>
              <span>·</span>
              <span>{vertical.hsRange}</span>
              <span>·</span>
              <span>{vertical.tagLabel}</span>
            </div>

            <h1 className="font-serif text-[clamp(2.8rem,6.5vw,5.6rem)] leading-[0.98] tracking-[-0.02em] font-medium text-dark-ink">
              {vertical.title}
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-dark-ink/82">
              {vertical.summary}
            </p>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-dark-hairline pt-7">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dark-muted">
                  B2B MOQ
                </p>
                <p className="mt-1 text-sm font-semibold text-dark-ink">{vertical.b2bMoq}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dark-muted">
                  Indicative FOB
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-brass-light">
                  {formatMoney(vertical.b2bPriceUSD, 'USD')} {vertical.b2bUnit}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dark-muted">
                  Sample Pack
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-dark-ink">
                  {formatMoney(vertical.b2cPriceUSD, 'USD')}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dark-muted">
                  Pallet Spec
                </p>
                <p className="mt-1 font-mono text-sm text-dark-ink">
                  {vertical.palletCbm} CBM · {vertical.palletWeightMt} MT
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-16">
        {/* Sub-products & Specs Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-light-hairline bg-linen shadow-[0_24px_60px_rgba(20,21,18,0.1)]">
              <Image
                src={vertical.image}
                alt={vertical.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)] mb-4 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Product Portfolio
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {vertical.subProducts.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-light-hairline bg-paper px-4 py-3 text-sm font-medium text-ink"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-light-hairline">
              <div>
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink mb-3 flex items-center gap-2">
                  <Package className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  Sea-Ready Packaging
                </h2>
                <ul className="space-y-2 text-sm text-ink-muted">
                  {vertical.packagingOptions.map((pkg) => (
                    <li key={pkg} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{pkg}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink mb-3 flex items-center gap-2">
                  <FileCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  Compliance &amp; Lab Docs
                </h2>
                <ul className="space-y-2 text-sm text-ink-muted">
                  {vertical.complianceDocs.map((doc) => (
                    <li key={doc} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-light-hairline bg-paper p-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <Globe2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  Active Corridors:
                </span>
                {vertical.keyMarkets.map((market) => (
                  <span key={market} className="font-mono text-xs font-medium text-ink">
                    {market}
                  </span>
                ))}
              </div>

              <Link
                href="/#consolidation"
                className="inline-flex items-center gap-2 rounded-full bg-obsidian px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-dark-ink hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors"
              >
                Add to Consolidation Load
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Explore Sibling Verticals */}
        <section className="pt-12 border-t border-light-hairline">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--accent)] mb-2">
            Consolidate Together
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink mb-8">
            Pair with other trade verticals
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {others.map((other) => (
              <Link
                key={other.id}
                href={`/verticals/${other.id}`}
                className="group rounded-2xl border border-light-hairline bg-paper overflow-hidden hover:border-[var(--accent)] transition-colors"
              >
                <div className="relative aspect-[4/3] bg-linen overflow-hidden">
                  <Image
                    src={other.image}
                    alt={other.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    {other.index} · {other.hsRange}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-ink group-hover:text-[var(--accent)] transition-colors">
                    {other.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
