import { BRAND_PARTNERS } from '../data/brands';

interface BrandMatrixProps {
  compact?: boolean;
}

export function BrandMatrix({ compact = false }: BrandMatrixProps) {
  const items = compact ? BRAND_PARTNERS.slice(0, 8) : BRAND_PARTNERS;

  return (
    <div className="grid grid-cols-2 border-t border-l border-[var(--color-hairline)] md:grid-cols-4">
      {items.map((brand) => (
        <article
          key={brand.name}
          className="brand-cell group relative flex min-h-[168px] flex-col items-center justify-between border-r border-b border-[var(--color-hairline)] bg-white p-6 text-center transition-colors duration-300 hover:bg-[var(--color-canvas)] lg:p-8"
        >
          {/* Architectural + Crosshair Tick (Castelli Brand Page Signature) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[9px] -left-[5px] font-mono text-xs text-[var(--color-muted)]/45 select-none"
          >
            +
          </span>

          <div className="flex h-20 w-full flex-1 items-center justify-center overflow-hidden py-2">
            {brand.logo ? (
              <img
                src={brand.logo}
                alt={brand.name}
                className={`w-auto object-contain opacity-85 mix-blend-multiply grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0 ${
                  brand.name === 'IMAB Concept' || brand.name === 'Marinelli Home'
                    ? 'h-28 scale-150'
                    : 'h-20'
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
        </article>
      ))}
    </div>
  );
}
