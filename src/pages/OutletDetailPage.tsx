import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Phone } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import {
  formatEuro,
  getDiscountPercent,
  getOutletBySlug,
  OUTLET_PRODUCTS,
} from '../data/outlet';
import { SITE_INFO } from '../data/site';

export function OutletDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getOutletBySlug(slug) : undefined;
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    setSelectedImage(0);
  }, [slug]);

  if (!product) {
    return <Navigate to="/outlet" replace />;
  }

  const discount = getDiscountPercent(product.listPrice, product.outletPrice);
  const savings =
    product.listPrice && product.outletPrice ? product.listPrice - product.outletPrice : null;

  const related = OUTLET_PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category,
  ).slice(0, 3);

  return (
    <Layout>
      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Outlet', to: '/outlet' },
          { label: product.title },
        ]}
        eyebrow={`${product.category} · ${product.brand}`}
        title={product.title}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <Link
            to="/outlet"
            className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)] transition-colors hover:text-[var(--color-primary)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Torna a tutte le offerte Outlet</span>
          </Link>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left 7 Cols: Architectural Photo Gallery */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-stone)]">
                <img
                  src={product.images[selectedImage] ?? product.images[0]}
                  alt={`${product.title} — vista ${selectedImage + 1}`}
                  className="h-full w-full object-cover"
                />
                {discount && (
                  <span className="font-mono-label absolute top-4 left-4 bg-[var(--color-primary)] px-3 py-1.5 text-xs text-white">
                    Sconto -{discount}%
                  </span>
                )}
              </div>

              {product.images.length > 1 && (
                <div className="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-4">
                  {product.images.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setSelectedImage(idx)}
                      aria-label={`Mostra immagine ${idx + 1}`}
                      className={`aspect-[4/3] cursor-pointer overflow-hidden border-2 transition-all ${
                        idx === selectedImage
                          ? 'border-[var(--color-primary)] opacity-100'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img src={src} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right 5 Cols: Technical & Pricing Editorial Sheet */}
            <div className="flex flex-col justify-between border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-7 sm:p-9 lg:col-span-5">
              <div>
                <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
                  SCHEDA COMPOSIZIONE SHOWROOM
                </p>

                {/* Price Block */}
                <div className="mt-5 border-b border-[var(--color-hairline)] pb-6">
                  {product.outletPrice && product.listPrice ? (
                    <>
                      <div className="flex flex-wrap items-baseline gap-3">
                        <span className="font-display text-4xl text-[var(--color-primary)]">
                          {formatEuro(product.outletPrice)}
                        </span>
                        <span className="text-base text-[var(--color-muted)] line-through">
                          {formatEuro(product.listPrice)}
                        </span>
                      </div>
                      {savings && (
                        <p className="mt-2 font-mono text-xs text-[var(--color-success)]">
                          Risparmio immediato di {formatEuro(savings)} · Pronta consegna
                        </p>
                      )}
                    </>
                  ) : (
                    <div>
                      <span className="font-display text-3xl text-[var(--color-primary)]">
                        Prezzo riservato in showroom
                      </span>
                      <p className="mt-2 font-mono text-xs text-[var(--color-muted)]">
                        Contattaci per conoscere la quotazione Outlet dedicata
                      </p>
                    </div>
                  )}
                </div>

                {/* Summary */}
                <p className="mt-6 text-base leading-relaxed text-[var(--color-ink-soft)]">
                  {product.summary}
                </p>

                {/* Dimensions */}
                <div className="mt-6 border border-[var(--color-stone-border)] bg-white p-4">
                  <p className="font-mono-label text-[10px] text-[var(--color-muted)]">
                    Ingombri e misure
                  </p>
                  <p className="mt-1 font-mono text-sm font-bold text-[var(--color-primary)]">
                    {product.dimensions}
                  </p>
                </div>

                {/* Specs List */}
                <div className="mt-6">
                  <p className="font-mono-label mb-3 text-[11px] text-[var(--color-muted)]">
                    Dettagli e dotazioni incluse
                  </p>
                  <ul className="space-y-2.5">
                    {product.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-ink-soft)]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 space-y-3 border-t border-[var(--color-hairline)] pt-6">
                <Link
                  to={`/contatti?prodotto=${encodeURIComponent(product.title)}`}
                  className="btn-editorial btn-editorial-solid w-full"
                >
                  <span>Richiedi disponibilità</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={SITE_INFO.phoneHref}
                  className="btn-editorial btn-editorial-outline w-full"
                >
                  <Phone className="h-4 w-4" />
                  <span>Chiama {SITE_INFO.phoneDisplay}</span>
                </a>
                <p className="pt-1 text-center text-xs text-[var(--color-muted)]">
                  Visibile dal vivo presso {SITE_INFO.address}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-[var(--color-hairline)] bg-[var(--color-canvas)] py-16 lg:py-20">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
            <h2 className="font-display text-3xl text-[var(--color-primary)]">
              Altre occasioni in {product.category}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/outlet/${item.slug}`}
                  className="group border border-[var(--color-hairline)] bg-white"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[var(--color-stone)]">
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl text-[var(--color-primary)] group-hover:text-[var(--color-accent-warm)]">
                      {item.title}
                    </h3>
                    {item.outletPrice && (
                      <p className="mt-2 font-display text-lg text-[var(--color-primary)]">
                        {formatEuro(item.outletPrice)}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}
