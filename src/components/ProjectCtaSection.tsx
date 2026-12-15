import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { SITE_INFO } from '../data/site';

interface ProjectCtaSectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  ctaLabel?: string;
}

export function ProjectCtaSection({
  eyebrow = 'CONSULENZA SU MISURA IN SHOWROOM',
  title = 'Hai anche tu un progetto da realizzare?',
  description = 'Vieni a trovarci in Via Casilina 40, Mignano Montelungo CE 81049 o prenota una consulenza personalizzata: ti accompagniamo dalla planimetria e dai render 3D fino al montaggio chiavi in mano.',
  ctaLabel = 'Prenota un appuntamento',
}: ProjectCtaSectionProps) {
  return (
    <section className="bg-[var(--color-canvas)] py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Castelli Signature Framed Architectural CTA Box */}
        <div className="mx-auto max-w-3xl border border-[var(--color-stone-border)] bg-white p-3 sm:p-4">
          <div className="border border-[var(--color-hairline)] px-6 py-12 text-center sm:px-14 sm:py-16">
            <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
              {eyebrow}
            </p>
            <h2 className="font-display mt-4 text-3xl leading-tight text-[var(--color-primary)] sm:text-4xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--color-muted)]">
              {description}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/contatti" className="btn-editorial btn-editorial-solid w-full sm:w-auto">
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE_INFO.phoneHref}
                className="btn-editorial btn-editorial-outline w-full sm:w-auto"
              >
                <Phone className="h-4 w-4" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
