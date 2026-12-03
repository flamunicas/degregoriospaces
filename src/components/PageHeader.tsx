import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  description?: string;
}

export function PageHeader({ breadcrumbs, eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="border-b border-[var(--color-hairline)] bg-white pt-32 pb-14 lg:pt-36 lg:pb-20">
      <div className="mx-auto max-w-[1440px] px-6 text-center lg:px-12">
        {/* Centered Breadcrumb Strip (Castelli Arreda Architectural Shell) */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center justify-center gap-1.5 text-xs text-[var(--color-muted)]">
          {breadcrumbs.map((item, index) => (
            <span key={item.label} className="inline-flex items-center gap-1.5">
              {index > 0 && <ChevronRight className="h-3 w-3 text-[var(--color-muted)]/60" />}
              {item.to ? (
                <Link to={item.to} className="transition-colors hover:text-[var(--color-primary)]">
                  {item.label}
                </Link>
              ) : (
                <span className="font-medium text-[var(--color-primary)]" aria-current="page">
                  {item.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        {eyebrow && (
          <p className="font-mono-label mb-3 text-[11px] text-[var(--color-accent-warm)]">
            {eyebrow}
          </p>
        )}

        <h1 className="font-display mx-auto max-w-4xl text-4xl leading-[1.15] text-[var(--color-primary)] sm:text-5xl lg:text-[3.5rem]">
          {title}
        </h1>

        {description && (
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
