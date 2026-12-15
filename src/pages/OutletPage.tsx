import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { ProjectCtaSection } from '../components/ProjectCtaSection';
import {
  formatEuro,
  getDiscountPercent,
  OUTLET_CATEGORIES,
  OUTLET_PRODUCTS,
  type OutletCategory,
} from '../data/outlet';

type SortOption = 'featured' | 'price-asc' | 'discount-desc';

export function OutletPage() {
  const [selectedCategory, setSelectedCategory] = useState<'Tutti' | OutletCategory>('Tutti');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const base =
      selectedCategory === 'Tutti'
        ? [...OUTLET_PRODUCTS]
        : OUTLET_PRODUCTS.filter((p) => p.category === selectedCategory);

    if (sortBy === 'price-asc') {
      base.sort((a, b) => (a.outletPrice ?? 999999) - (b.outletPrice ?? 999999));
    } else if (sortBy === 'discount-desc') {
      base.sort(
        (a, b) =>
          (getDiscountPercent(b.listPrice, b.outletPrice) ?? 0) -
          (getDiscountPercent(a.listPrice, a.outletPrice) ?? 0),
      );
    }
    return base;
  }, [selectedCategory, sortBy]);

  return (
    <Layout>
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Outlet' }]}
        eyebrow="PRONTA CONSEGNA DA SHOWROOM"
        title="Occasioni e offerte arredamento"
        description="Cucine con isola, divani sartoriali, camere da letto in legno massello, camerette e tavoli di design esposti nel nostro showroom in Via Casilina 40, Mignano Montelungo CE 81049 con sconti fino al 55%."
      />

      {/* Modernized Architectural Filter & Sort Bar */}
      <section className="border-b border-[var(--color-hairline)] bg-[var(--color-canvas)]">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-6 py-5 lg:flex-row lg:items-center lg:px-12">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtra per categoria">
            {OUTLET_CATEGORIES.map((cat) => {
              const count =
                cat === 'Tutti'
                  ? OUTLET_PRODUCTS.length
                  : OUTLET_PRODUCTS.filter((p) => p.category === cat).length;
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={`min-h-[42px] cursor-pointer border px-4 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                    active
                      ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                      : 'border-[var(--color-stone-border)] bg-white text-[var(--color-ink-soft)] hover:border-[var(--color-primary)]'
                  }`}
                >
                  {cat}{' '}
                  <span className="ml-1 font-mono text-[11px] opacity-75">({count})</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="outlet-sort"
              className="font-mono-label text-[11px] text-[var(--color-muted)]"
            >
              Ordina:
            </label>
            <div className="relative">
              <select
                id="outlet-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-11 appearance-none border border-[var(--color-stone-border)] bg-white py-2 pr-10 pl-3.5 text-sm text-[var(--color-primary)]"
              >
                <option value="featured">In evidenza</option>
                <option value="discount-desc">Sconto maggiore</option>
                <option value="price-asc">Prezzo crescente</option>
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Catalog Grid */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((item) => {
              const discount = getDiscountPercent(item.listPrice, item.outletPrice);
              return (
                <Link
                  key={item.slug}
                  to={`/outlet/${item.slug}`}
                  className="group flex flex-col border border-[var(--color-hairline)] bg-[var(--color-canvas)] transition-colors duration-300 hover:border-[var(--color-primary)]/50"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-stone)]">
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      {discount && (
                        <span className="font-mono-label bg-[var(--color-primary)] px-2.5 py-1 text-[11px] text-white">
                          -{discount}%
                        </span>
                      )}
                      <span className="font-mono-label bg-white/95 px-2.5 py-1 text-[10px] text-[var(--color-primary)]">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="font-mono-label text-[10px] text-[var(--color-accent-warm)]">
                        {item.brand}
                      </p>
                      <h2 className="font-display mt-2 text-2xl leading-snug text-[var(--color-primary)] group-hover:text-[var(--color-accent-warm)]">
                        {item.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-muted)] line-clamp-2">
                        {item.summary}
                      </p>
                      <p className="mt-3 font-mono text-xs text-[var(--color-muted)]">
                        {item.dimensions}
                      </p>
                    </div>

                    <div className="mt-6 flex items-end justify-between border-t border-[var(--color-hairline)] pt-5">
                      {item.outletPrice && item.listPrice ? (
                        <div>
                          <span className="block text-xs text-[var(--color-muted)] line-through">
                            Listino {formatEuro(item.listPrice)}
                          </span>
                          <span className="font-display text-2xl text-[var(--color-primary)]">
                            {formatEuro(item.outletPrice)}
                          </span>
                        </div>
                      ) : (
                        <div>
                          <span className="block font-mono-label text-[10px] text-[var(--color-muted)]">
                            Offerta Riservata
                          </span>
                          <span className="font-display text-lg text-[var(--color-primary)]">
                            Quotazione in showroom
                          </span>
                        </div>
                      )}

                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)]">
                        <span>Scheda</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <ProjectCtaSection
        eyebrow="PEZZI UNICI DA ESPOSIZIONE"
        title="Vuoi visionare dal vivo una proposta Outlet?"
        description="Ogni composizione Outlet è un pezzo unico esposto nel nostro showroom in Via Casilina 40, Mignano Montelungo CE 81049. Contattaci per verificare la disponibilità immediata e adattare il montaggio ai tuoi spazi."
      />
    </Layout>
  );
}
