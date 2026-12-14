import { BRAND_PARTNERS } from '../data/brands';

interface BrandMatrixProps {
  compact?: boolean;
}

export function BrandMatrix({ compact = false }: BrandMatrixProps) {
  const items = compact ? BRAND_PARTNERS.slice(0, 8) : BRAND_PARTNERS;

  return (
    <div className="grid grid-cols-2 border-t border-l border-[var(--color-hairline)] md:grid-cols-4">
      {items.map((brand) => {
        const cardContent = (
          <>
            {/* Architectural + Crosshair Tick (Castelli Brand Page Signature) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-[9px] -left-[5px] font-mono text-xs text-[var(--color-muted)]/45 select-none"
            >
              +
            </span>

            <div className="flex h-28 w-full items-center justify-center overflow-hidden p-1">
              {brand.logo ? (
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className={`max-h-24 w-auto max-w-full object-contain opacity-85 mix-blend-multiply grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0 ${
                    brand.invertLogo ? 'invert' : ''
                  } ${
                    brand.name === 'IMAB Concept' || brand.name === 'Marinelli Home'
                      ? 'scale-[1.75]'
                      : ''
                  }`}
                />
              ) : (
                <span className="font-display text-xl tracking-tight text-[var(--color-primary)] transition-colors duration-300 group-hover:text-[var(--color-accent-warm)] sm:text-2xl">
                  {brand.name}
                </span>
              )}
            </div>

            <div className="w-full pt-3">
              <p className="font-mono-label text-[10px] text-[var(--color-muted)]">
                {brand.category}
              </p>
              {!compact && (
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">
                  {brand.description}
                </p>
              )}
            </div>
          </>
        );

        const cardClass =
          'brand-cell group relative flex min-h-[168px] flex-col items-center justify-between border-r border-b border-[var(--color-hairline)] bg-white p-6 text-center transition-colors duration-300 hover:bg-[var(--color-canvas)] lg:p-8';

        return brand.url ? (
          <a
            key={brand.name}
            href={brand.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cardClass}
          >
            {cardContent}
          </a>
        ) : (
          <article key={brand.name} className={cardClass}>
            {cardContent}
          </article>
        );
      })}
    </div>
  );
}
