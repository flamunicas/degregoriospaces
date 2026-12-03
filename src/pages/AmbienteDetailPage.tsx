import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { ProjectCtaSection } from '../components/ProjectCtaSection';
import { AMBIENTI, getAmbienteBySlug } from '../data/ambienti';
import { formatEuro, getDiscountPercent, OUTLET_PRODUCTS } from '../data/outlet';

export function AmbienteDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const room = slug ? getAmbienteBySlug(slug) : undefined;
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  useEffect(() => {
    setActiveTabIndex(0);
  }, [slug]);

  if (!room) {
    return <Navigate to="/ambienti/cucine" replace />;
  }

  const activeSolution = room.solutions[activeTabIndex] ?? room.solutions[0];
  const relatedOutlet = OUTLET_PRODUCTS.filter((p) => p.category === room.outletCategory).slice(
    0,
    3,
  );

  return (
    <Layout>
      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Ambienti', to: '/ambienti/cucine' },
          { label: room.name },
        ]}
        eyebrow={`AMBIENTE ${room.number} · MADE IN ITALY`}
        title={room.heroTitle}
        description={room.heroSubtitle}
      />

      {/* Quick Sibling Ambienti Strip */}
      <nav
        aria-label="Altri ambienti"
        className="border-b border-[var(--color-hairline)] bg-[var(--color-canvas)]"
      >
        <div className="mx-auto flex max-w-[1440px] gap-2 overflow-x-auto px-6 py-3 lg:justify-center lg:px-12">
          {AMBIENTI.map((a) => {
            const isCurrent = a.slug === room.slug;
            return (
              <Link
                key={a.slug}
                to={`/ambienti/${a.slug}`}
                className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 border px-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  isCurrent
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                    : 'border-[var(--color-hairline)] bg-white text-[var(--color-ink-soft)] hover:border-[var(--color-primary)]'
                }`}
              >
                <span className="font-mono text-[10px] opacity-70">{a.number}</span>
                <span>{a.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Editorial Intro + Hero Photograph */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-5">
            <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
              PROGETTAZIONE SU MISURA
            </p>
            <h2 className="font-display mt-3 text-3xl leading-tight text-[var(--color-primary)] sm:text-4xl">
              {room.introHeading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--color-muted)]">
              {room.introBody}
            </p>

            <div className="mt-8 border-t border-[var(--color-hairline)] pt-6">
              <p className="font-mono-label mb-3 text-[10px] text-[var(--color-muted)]">
                Marchi e partner selezionati
              </p>
              <div className="flex flex-wrap gap-2">
                {room.brands.map((brand) => (
                  <span
                    key={brand}
                    className="border border-[var(--color-stone-border)] bg-[var(--color-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--color-primary)]"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/10] overflow-hidden bg-[var(--color-stone)]">
              <img
                src={room.heroImage}
                alt={room.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Solutions / Configurations Tabs */}
      <section className="border-t border-[var(--color-hairline)] bg-[var(--color-canvas)] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="max-w-2xl">
            <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
              SOLUZIONI MODULARI
            </p>
            <h2 className="font-display mt-3 text-3xl text-[var(--color-primary)] sm:text-4xl">
              {room.solutionHeading}
            </h2>
          </div>

          {/* Architectural Tab Bar */}
          <div
            role="tablist"
            aria-label={room.solutionHeading}
            className="mt-8 flex flex-wrap gap-2 border-b border-[var(--color-hairline)] pb-6"
          >
            {room.solutions.map((sol, idx) => {
              const selected = idx === activeTabIndex;
              return (
                <button
                  key={sol.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTabIndex(idx)}
                  className={`min-h-[44px] cursor-pointer border px-5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                    selected
                      ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                      : 'border-[var(--color-stone-border)] bg-white text-[var(--color-ink-soft)] hover:border-[var(--color-primary)]'
                  }`}
                >
                  {sol.label}
                </button>
              );
            })}
          </div>

          {/* Active Solution Content */}
          <div
            role="tabpanel"
            className="mt-10 grid grid-cols-1 items-center gap-10 border border-[var(--color-hairline)] bg-white p-6 lg:grid-cols-12 lg:p-10"
          >
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden bg-[var(--color-stone)]">
                <img
                  src={activeSolution.image}
                  alt={activeSolution.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 lg:pl-4">
              <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
                0{activeTabIndex + 1} / 0{room.solutions.length}
              </p>
              <h3 className="font-display mt-3 text-3xl text-[var(--color-primary)]">
                {activeSolution.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
                {activeSolution.description}
              </p>

              <ul className="mt-6 space-y-3 border-t border-[var(--color-hairline)] pt-6">
                {activeSolution.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[var(--color-ink-soft)]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  to={`/contatti?ambiente=${encodeURIComponent(room.name)}`}
                  className="btn-editorial btn-editorial-outline"
                >
                  Richiedi progetto per {room.name}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Optional Styles / Materials Section */}
      {room.styles && room.styles.length > 0 && (
        <section className="border-t border-[var(--color-hairline)] bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
            <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
              ESTETICA &amp; FINITURE
            </p>
            <h2 className="font-display mt-3 text-3xl text-[var(--color-primary)] sm:text-4xl">
              {room.stylesHeading}
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {room.styles.map((style, idx) => (
                <div
                  key={style.title}
                  className="border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-7"
                >
                  <p className="font-mono-label text-[11px] text-[var(--color-muted)]">
                    0{idx + 1}
                  </p>
                  <h3 className="font-display mt-3 text-2xl text-[var(--color-primary)]">
                    {style.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                    {style.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Special Authorized Dealer Section (e.g. Magniflex on Zona Notte) */}
      {room.extraSection && (
        <section className="border-t border-[var(--color-hairline)] bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
            <div className="max-w-2xl">
              <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
                {room.extraSection.eyebrow}
              </p>
              <h2 className="font-display mt-3 text-3xl text-[var(--color-primary)] sm:text-4xl">
                {room.extraSection.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
                {room.extraSection.description}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {room.extraSection.cards.map((card) => (
                <div
                  key={card.title}
                  className="border border-[var(--color-hairline)] bg-[var(--color-canvas)]"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[var(--color-stone)]">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-7">
                    <h3 className="font-display text-2xl text-[var(--color-primary)]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Inspiration Photo Gallery */}
      <section className="border-t border-[var(--color-hairline)] bg-[var(--color-canvas)] py-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
            ISPIRAZIONI DAL NOSTRO SHOWROOM
          </p>
          <h2 className="font-display mt-3 text-3xl text-[var(--color-primary)]">
            Galleria {room.name}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {room.galleryImages.map((img) => (
              <div
                key={img.src}
                className="aspect-square overflow-hidden bg-[var(--color-stone)]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Outlet Proposals */}
      {relatedOutlet.length > 0 && (
        <section className="border-t border-[var(--color-hairline)] bg-white py-20">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
                  OCCASIONI IN PRONTA CONSEGNA
                </p>
                <h2 className="font-display mt-2 text-3xl text-[var(--color-primary)]">
                  Proposte Outlet · {room.outletCategory}
                </h2>
              </div>
              <Link
                to="/outlet"
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-primary)]"
              >
                <span>Tutto l&rsquo;Outlet</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {relatedOutlet.map((item) => {
                const discount = getDiscountPercent(item.listPrice, item.outletPrice);
                return (
                  <Link
                    key={item.slug}
                    to={`/outlet/${item.slug}`}
                    className="group border border-[var(--color-hairline)] bg-[var(--color-canvas)] transition-colors hover:border-[var(--color-primary)]/40"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-stone)]">
                      <img
                        src={item.images[0]}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {discount && (
                        <span className="font-mono-label absolute top-3 left-3 bg-[var(--color-primary)] px-2.5 py-1 text-[11px] text-white">
                          -{discount}%
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <p className="font-mono-label text-[10px] text-[var(--color-muted)]">
                        {item.brand}
                      </p>
                      <h3 className="font-display mt-1.5 text-xl text-[var(--color-primary)]">
                        {item.title}
                      </h3>
                      <div className="mt-4 flex items-baseline gap-2.5">
                        {item.outletPrice && item.listPrice ? (
                          <>
                            <span className="font-display text-lg text-[var(--color-primary)]">
                              {formatEuro(item.outletPrice)}
                            </span>
                            <span className="text-xs text-[var(--color-muted)] line-through">
                              {formatEuro(item.listPrice)}
                            </span>
                          </>
                        ) : (
                          <span className="font-mono-label text-[11px] text-[var(--color-primary)]">
                            Prezzo in showroom
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <ProjectCtaSection title={room.ctaTitle} description={room.ctaDescription} />
    </Layout>
  );
}
