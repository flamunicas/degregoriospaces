import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Cuboid, Ruler, Wrench } from 'lucide-react';
import { PROCESS_STEPS } from '../data/site';

const STEP_ICONS = [Compass, Cuboid, Ruler, Wrench];

export function ClientCenterSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STEPS[activeIndex];

  return (
    <section className="bg-[var(--color-canvas)] py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section Heading (Castelli Signature) */}
        <div className="mx-auto mb-14 max-w-2xl text-center lg:mb-16">
          <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
            IL NOSTRO METODO DI PROGETTAZIONE
          </p>
          <h2 className="font-display mt-3 text-3xl leading-tight text-[var(--color-primary)] sm:text-4xl lg:text-[2.75rem]">
            Il Cliente al Centro del Progetto
          </h2>
          <p className="mt-4 text-base text-[var(--color-muted)]">
            Seleziona una fase per scoprire come accompagniamo ogni cliente dalla prima idea al
            montaggio chiavi in mano.
          </p>
        </div>

        {/* Castelli 3-Column Symmetric Architectural Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {/* Left Square: Dynamic Step Photo */}
          <div className="relative aspect-square overflow-hidden bg-[var(--color-stone)]">
            {PROCESS_STEPS.map((step, idx) => (
              <img
                key={step.id}
                src={step.image}
                alt={step.imageAlt}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                  idx === activeIndex ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
            <div className="card-vignette absolute inset-0" />
            <div className="absolute inset-x-6 bottom-6 text-white">
              <p className="font-mono-label text-[11px] text-white/80">
                Fase {current.number} / 04
              </p>
              <p className="font-display mt-1 text-2xl">{current.shortTitle}</p>
            </div>
          </div>

          {/* Center Square: Interactive 2x2 Quadrant with Central "Cliente" Badge */}
          <div className="relative grid aspect-square grid-cols-2 grid-rows-2 gap-3 bg-transparent">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[idx];
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`group relative flex cursor-pointer flex-col items-center justify-center border p-5 text-center transition-all duration-300 ${
                    isSelected
                      ? 'border-[var(--color-primary)] bg-[var(--color-stone)] text-[var(--color-primary)]'
                      : 'border-[var(--color-stone-border)] bg-white text-[var(--color-ink-soft)] hover:border-[var(--color-primary)]/50 hover:bg-[var(--color-canvas)]'
                  }`}
                >
                  <span className="font-mono-label absolute top-3.5 left-4 text-[10px] text-[var(--color-muted)]">
                    {step.number}
                  </span>
                  <Icon
                    className={`mb-3 h-6 w-6 transition-transform duration-300 group-hover:scale-110 ${
                      isSelected ? 'text-[var(--color-primary)]' : 'text-[var(--color-muted)]'
                    }`}
                    strokeWidth={1.5}
                  />
                  <span className="font-display text-base leading-snug sm:text-lg">
                    {step.shortTitle}
                  </span>
                  <span
                    className={`mt-2 h-[1.5px] w-6 transition-all duration-300 ${
                      isSelected ? 'bg-[var(--color-primary)]' : 'bg-transparent'
                    }`}
                  />
                </button>
              );
            })}

            {/* Central Circular "Cliente" Hub Badge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[var(--color-canvas)] bg-[var(--color-primary)] text-white shadow-md sm:h-28 sm:w-28"
            >
              <span className="font-display text-base tracking-wide sm:text-lg">Cliente</span>
            </div>
          </div>

          {/* Right Square: Active Step Editorial Details + Blueprint Photo Accent */}
          <div className="flex aspect-square flex-col justify-between border border-[var(--color-stone-border)] bg-white p-7 sm:p-9">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--color-hairline)] pb-4">
                <span className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
                  FASE {current.number}
                </span>
                <span className="font-mono text-xs text-[var(--color-muted)]">
                  Incluso nel servizio
                </span>
              </div>

              <h3 className="font-display mt-6 text-2xl leading-snug text-[var(--color-primary)] sm:text-[1.75rem]">
                {current.fullTitle}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                {current.description}
              </p>
            </div>

            <div className="mt-6 space-y-5 border-t border-[var(--color-hairline)] pt-5">
              <div>
                <p className="font-mono-label text-[10px] text-[var(--color-muted)]">
                  Output della fase
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--color-primary)]">
                  {current.deliverable}
                </p>
              </div>

              <Link
                to="/progettazione"
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-primary)] hover:text-[var(--color-accent-warm)]"
              >
                <span>Scopri il percorso completo</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
