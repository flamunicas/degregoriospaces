import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Layout } from '../components/Layout';
import { HeroSlider } from '../components/HeroSlider';
import { ClientCenterSection } from '../components/ClientCenterSection';
import { BrandMatrix } from '../components/BrandMatrix';
import { FaqAccordion } from '../components/FaqAccordion';
import { ProjectCtaSection } from '../components/ProjectCtaSection';
import { AMBIENTI } from '../data/ambienti';
import { formatEuro, getDiscountPercent, OUTLET_PRODUCTS } from '../data/outlet';
import { VALUE_PILLARS } from '../data/site';

export function HomePage() {
  const featuredOutlet = OUTLET_PRODUCTS.filter((p) => p.featured).slice(0, 4);

  return (
    <Layout transparentHeader>
      {/* 1. Full-Viewport Editorial Hero Slider */}
      <HeroSlider />

      {/* Architectural 4-Pillar Trust Strip */}
      <section aria-label="Punti di forza" className="border-b border-[var(--color-hairline)] bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[var(--color-hairline)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {VALUE_PILLARS.map((pillar) => (
            <div key={pillar.index} className="px-6 py-7 lg:px-8 lg:py-8">
              <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
                {pillar.index}
              </p>
              <h2 className="font-display mt-2 text-xl text-[var(--color-primary)]">
                {pillar.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Castelli Signature Asymmetric Split (58/42) — Showroom & Outlet Preview */}
      <section className="bg-[var(--color-canvas)] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-12">
          {/* Left 7 Cols: Large Architectural Photo with Bottom-Left Serif Overlay */}
          <div className="lg:col-span-7">
            <Link
              to="/outlet"
              className="group relative block aspect-[4/3] overflow-hidden bg-[var(--color-stone)]"
            >
              <img
                src="/images/showroom/showroom-1.jpg"
                alt="Showroom De Gregorio Spaces — esposizione living e cucina con isola"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="card-vignette absolute inset-0" />
              <div className="absolute inset-x-8 bottom-8 flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="font-mono-label text-[11px] text-white/80">
                    Pronta consegna · Sconti fino al 55%
                  </p>
                  <span className="font-display mt-2 inline-flex items-center gap-3 text-3xl sm:text-4xl lg:text-5xl">
                    <span>Sfoglia l&rsquo;Outlet</span>
                    <ArrowRight className="h-7 w-7 transition-transform duration-300 group-hover:translate-x-2" />
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/* Right 5 Cols: Editorial Showcase Stack */}
          <div className="flex flex-col items-center text-center lg:col-span-5">
            {/* Overlapping Print/Lookbook Preview Composition (Castelli modulo_home_8 modernized) */}
            <div className="relative mb-10 flex h-56 w-full max-w-xs items-center justify-center">
              <div className="absolute left-4 top-2 h-44 w-36 -rotate-6 overflow-hidden border border-[var(--color-stone-border)] bg-white p-1.5 shadow-md">
                <img
                  src="/images/outlet/camera-tea-1.jpg"
                  alt="Anteprima Camera TEA Fasolin"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative z-10 ml-12 mt-6 h-48 w-40 rotate-3 overflow-hidden border border-[var(--color-stone-border)] bg-white p-1.5 shadow-xl">
                <img
                  src="/images/outlet/cucina-piana-1.jpg"
                  alt="Anteprima Cucina IMAB Concept Piana"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
              OCCASIONI DA SHOWROOM
            </p>
            <h2 className="font-display mt-3 text-3xl text-[var(--color-primary)] sm:text-4xl">
              Lasciati ispirare
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--color-muted)]">
              Scopri le nostre composizioni esposte a condizioni riservate: cucine con isola,
              divani sartoriali, camere in legno massello e complementi Made in Italy subito
              disponibili con sconti fino al 55%.
            </p>
            <div className="mt-8">
              <Link to="/outlet" className="btn-editorial btn-editorial-outline">
                Vedi tutte le {OUTLET_PRODUCTS.length} occasioni
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Castelli Signature Heritage Full-Bleed Banner with Double-Framed Editorial Card */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <img
          src="/images/showroom/showroom-banner.jpg"
          alt="Ambientazione interna dello showroom De Gregorio Spaces"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/25" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="mx-auto max-w-3xl bg-white/92 p-3 shadow-2xl backdrop-blur-md sm:p-4">
            <div className="border border-[var(--color-stone-border)] px-6 py-12 text-center sm:px-14 sm:py-16">
              <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
                TRE GENERAZIONI DI ESPERIENZA · OLTRE 50 ANNI
              </p>
              <h2 className="font-display mt-4 text-3xl leading-tight text-[var(--color-primary)] sm:text-4xl lg:text-[2.75rem]">
                Tre generazioni, un&rsquo;unica missione: spazi che parlano di te
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-ink-soft)]">
                Da oltre cinquant&rsquo;anni accompagniamo famiglie e professionisti nella creazione
                del loro spazio abitativo ideale. Il nostro showroom di oltre{' '}
                <strong className="font-semibold text-[var(--color-primary)]">1.400 mq</strong> a
                Via Casilina 40, Mignano Montelungo CE 81049 — a pochi minuti da Cassino, Venafro, Caserta, Isernia e
                Frosinone — espone le migliori collezioni Made in Italy per toccare con mano
                materiali, finiture e comfort.
              </p>
              <div className="mt-9">
                <Link to="/showroom" className="btn-editorial btn-editorial-outline">
                  Scopri lo showroom
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Castelli Signature 3x2 Symmetric Square Ambienti Grid */}
      <section className="bg-[var(--color-canvas)] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mb-16">
            <div className="max-w-2xl">
              <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
                COLLEZIONI &amp; AMBIENTI
              </p>
              <h2 className="font-display mt-3 text-3xl leading-tight text-[var(--color-primary)] sm:text-4xl lg:text-[2.75rem]">
                Arrediamo ogni ambiente della tua casa
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              Soluzioni personalizzate in stile moderno, contemporaneo, classico e industrial per
              una casa armoniosa in ogni dettaglio.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AMBIENTI.map((room) => (
              <Link
                key={room.slug}
                to={`/ambienti/${room.slug}`}
                className="group relative block aspect-square overflow-hidden bg-[var(--color-stone)]"
              >
                <img
                  src={room.cardImage}
                  alt={`${room.name} Made in Italy — De Gregorio Spaces`}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="card-vignette absolute inset-0 opacity-85 transition-opacity duration-300 group-hover:opacity-100" />

                <span className="font-mono-label absolute top-5 left-6 text-[11px] text-white/80">
                  {room.number}
                </span>

                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between text-white">
                  <div>
                    <h3 className="font-display text-3xl text-white sm:text-4xl">
                      {room.name}
                    </h3>
                    <p className="mt-1 text-xs text-white/75">
                      {room.brands.slice(0, 3).join(' · ')}
                    </p>
                  </div>
                  <ArrowRight className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:translate-x-2" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive "Il Cliente al Centro del Progetto" 3-Column Showcase */}
      <ClientCenterSection />

      {/* 6. Curated Real Outlet Highlights */}
      <section className="border-t border-[var(--color-hairline)] bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
                SELEZIONE PRONTA CONSEGNA
              </p>
              <h2 className="font-display mt-3 text-3xl text-[var(--color-primary)] sm:text-4xl">
                Occasioni in evidenza dall&rsquo;Outlet
              </h2>
            </div>
            <Link
              to="/outlet"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-primary)] hover:text-[var(--color-accent-warm)]"
            >
              <span>Tutte le {OUTLET_PRODUCTS.length} proposte</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featuredOutlet.map((item) => {
              const discount = getDiscountPercent(item.listPrice, item.outletPrice);
              return (
                <Link
                  key={item.slug}
                  to={`/outlet/${item.slug}`}
                  className="group flex flex-col border border-[var(--color-hairline)] bg-[var(--color-canvas)] transition-colors hover:border-[var(--color-primary)]/40"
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
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="font-mono-label text-[10px] text-[var(--color-muted)]">
                        {item.category} · {item.brand}
                      </p>
                      <h3 className="font-display mt-2 text-xl leading-snug text-[var(--color-primary)] group-hover:text-[var(--color-accent-warm)]">
                        {item.title}
                      </h3>
                      <p className="mt-2 font-mono text-[11px] text-[var(--color-muted)]">
                        {item.dimensions}
                      </p>
                    </div>
                    <div className="mt-5 flex items-baseline justify-between border-t border-[var(--color-hairline)] pt-4">
                      {item.outletPrice && item.listPrice ? (
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-display text-xl text-[var(--color-primary)]">
                            {formatEuro(item.outletPrice)}
                          </span>
                          <span className="text-xs text-[var(--color-muted)] line-through">
                            {formatEuro(item.listPrice)}
                          </span>
                        </div>
                      ) : (
                        <span className="font-mono-label text-[11px] text-[var(--color-primary)]">
                          Su richiesta
                        </span>
                      )}
                      <ArrowRight className="h-4 w-4 text-[var(--color-muted)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--color-primary)]" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Castelli Architectural Crosshair Brand Partner Matrix */}
      <section className="bg-[var(--color-canvas)] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
                RIVENDITORE AUTORIZZATO
              </p>
              <h2 className="font-display mt-3 text-3xl text-[var(--color-primary)] sm:text-4xl">
                I migliori marchi del design italiano
              </h2>
            </div>
            <Link
              to="/brand"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-primary)] hover:text-[var(--color-accent-warm)]"
            >
              <span>Scopri tutti i brand</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
            </Link>
          </div>

          <BrandMatrix compact />
        </div>
      </section>

      {/* 8. FAQ Accordion */}
      <FaqAccordion />

      {/* 9. Castelli Framed Project CTA Box */}
      <ProjectCtaSection />
    </Layout>
  );
}
