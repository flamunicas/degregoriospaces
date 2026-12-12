import { Link } from 'react-router-dom';
import { MapPin, Navigation, ShieldAlert, SlidersHorizontal } from 'lucide-react';
import { useCookieConsent } from '../context/CookieConsentContext';
import { SITE_INFO } from '../data/site';

interface ConsentGoogleMapProps {
  title: string;
  heightClass?: string;
}

export function ConsentGoogleMap({
  title,
  heightClass = 'min-h-[420px] h-full',
}: ConsentGoogleMapProps) {
  const { hasConsent, acceptMapsOnly, openPreferences } = useCookieConsent();
  const mapsAllowed = hasConsent('maps');

  if (mapsAllowed) {
    return (
      <div className={`relative w-full bg-[var(--color-stone)] ${heightClass}`}>
        <iframe
          title={title}
          src={SITE_INFO.mapsEmbedUrl}
          className={`w-full border-0 ${heightClass}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <button
          type="button"
          onClick={openPreferences}
          className="absolute right-3 bottom-3 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border border-[var(--color-stone-border)] bg-white/95 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--color-primary)] shadow-sm backdrop-blur-sm transition-colors hover:bg-[var(--color-primary)] hover:text-white"
        >
          <SlidersHorizontal className="h-3 w-3" />
          <span>Preferenze Google Maps</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className={`flex w-full flex-col items-center justify-center border border-[var(--color-stone-border)] bg-[var(--color-canvas)] px-6 py-12 text-center ${heightClass}`}
    >
      <div className="mx-auto max-w-md">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center border border-[var(--color-stone-border)] bg-white text-[var(--color-accent-warm)]">
          <MapPin className="h-5 w-5" />
        </div>

        <p className="font-mono-label mt-4 text-[10px] text-[var(--color-accent-warm)]">
          BLOCCO PREVENTIVO GDPR · GOOGLE MAPS
        </p>

        <h3 className="font-display mt-2 text-2xl text-[var(--color-primary)]">
          Mappa interattiva dello showroom
        </h3>

        <p className="mt-2 text-sm font-medium text-[var(--color-primary)]">
          {SITE_INFO.address}
        </p>

        <p className="mt-3 flex items-start justify-center gap-2 text-xs leading-relaxed text-[var(--color-muted)]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-muted)]" />
          <span>
            Per tutelare la tua privacy, la mappa di Google Maps non viene caricata
            automaticamente. Attivandola acconsenti al trasferimento di dati tecnici verso Google
            Ireland Ltd. secondo la nostra{' '}
            <Link to="/cookie-policy" className="underline hover:text-[var(--color-primary)]">
              Cookie Policy
            </Link>
            .
          </span>
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={acceptMapsOnly}
            className="btn-editorial btn-editorial-solid min-h-[44px] w-full px-5 py-2.5 text-[11px] sm:w-auto"
          >
            Carica mappa Google
          </button>
          <a
            href={SITE_INFO.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial btn-editorial-outline min-h-[44px] w-full px-5 py-2.5 text-[11px] sm:w-auto"
          >
            <Navigation className="h-3.5 w-3.5" />
            <span>Apri su Maps</span>
          </a>
        </div>
      </div>
    </div>
  );
}
