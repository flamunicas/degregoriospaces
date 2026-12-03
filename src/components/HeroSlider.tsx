import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/site';

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(next, 6500);
    return () => window.clearInterval(timer);
  }, [paused, next]);

  const current = HERO_SLIDES[active];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Ambientazioni in evidenza De Gregorio Spaces"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative h-[100svh] min-h-[660px] max-h-[1040px] w-full overflow-hidden bg-[#141413] text-white"
    >
      {/* Full-bleed photographic slides */}
      {HERO_SLIDES.map((slide, idx) => {
        const isCurrent = idx === active;
        return (
          <div
            key={slide.id}
            aria-hidden={!isCurrent}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              isCurrent ? 'z-10 opacity-100' : 'z-0 opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.imageAlt}
              className={`h-full w-full object-cover ${isCurrent ? 'animate-ken-burns' : ''}`}
            />
            {/* Calibrated dark gradient for effortless WCAG AA legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/35" />
          </div>
        );
      })}

      {/* Main Content Overlay (Castelli Bottom-Left Editorial Hierarchy) */}
      <div className="relative z-20 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-20 lg:px-12 lg:pb-24">
        <div className="max-w-2xl">
          <p className="font-mono-label mb-4 text-[11px] text-white/80">
            0{active + 1} / 0{HERO_SLIDES.length} — De Gregorio Spaces
          </p>

          <h1
            key={current.id}
            className="font-display animate-fade-in text-5xl leading-[1.05] text-white sm:text-6xl lg:text-[5rem]"
          >
            {current.title}
          </h1>

          <p
            key={`${current.id}-sub`}
            className="animate-fade-in mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            {current.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              to={current.ctaHref}
              className="focus-light group inline-flex min-h-[48px] items-center gap-3 text-lg font-light tracking-wide text-white transition-opacity hover:opacity-90"
            >
              <span className="border-b border-white/50 pb-1 transition-colors group-hover:border-white">
                {current.ctaLabel}
              </span>
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
            </Link>

            <Link
              to="/contatti"
              className="btn-editorial btn-editorial-light focus-light hidden sm:inline-flex"
            >
              Prenota consulenza
            </Link>
          </div>
        </div>
      </div>

      {/* Castelli Signature Right-Edge Vertical Rotated Copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-24 z-20 hidden lg:block xl:right-10"
      >
        <p className="vertical-editorial-text font-mono-label text-[11px] tracking-[0.22em] text-white/75">
          {current.verticalCaption}
        </p>
      </div>

      {/* Bottom-Center Castelli Circular Bullets + Keyboard Controls */}
      <div className="absolute inset-x-0 bottom-7 z-20 flex items-center justify-center gap-6 px-6">
        <button
          type="button"
          onClick={prev}
          aria-label="Slide precedente"
          className="focus-light inline-flex h-10 w-10 cursor-pointer items-center justify-center text-white/75 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3" role="tablist" aria-label="Seleziona ambientazione">
          {HERO_SLIDES.map((slide, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Mostra slide ${idx + 1}: ${slide.title}`}
                onClick={() => setActive(idx)}
                className={`focus-light h-4 w-4 cursor-pointer rounded-full border-2 border-white transition-all duration-300 ${
                  isSelected ? 'scale-110 bg-white' : 'bg-transparent opacity-60 hover:opacity-100'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Slide successiva"
          className="focus-light inline-flex h-10 w-10 cursor-pointer items-center justify-center text-white/75 transition-colors hover:text-white"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
