import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import {
  CONSENT_POLICY_VERSION,
  useCookieConsent,
  type CookiePreferences,
} from '../context/CookieConsentContext';

interface CategoryDescriptor {
  key: keyof Omit<CookiePreferences, 'necessary'>;
  title: string;
  badge: string;
  description: string;
  providers: string;
}

const OPTIONAL_CATEGORIES: CategoryDescriptor[] = [
  {
    key: 'maps',
    title: 'Contenuti esterni e Mappe interattive',
    badge: 'Terze parti',
    description:
      'Consente il caricamento delle mappe interattive di Google Maps nelle pagine Showroom e Contatti per visualizzare il percorso verso Via Casilina 40, Mignano Montelungo CE 81049.',
    providers: 'Google Ireland Limited / Google LLC',
  },
  {
    key: 'analytics',
    title: 'Cookie statistici e di analisi',
    badge: 'Opzionale',
    description:
      'Permette di raccogliere statistiche aggregate e anonimizzate sulle visite per migliorare la qualità dei contenuti. Attualmente non vengono attivati tracker di terze parti senza consenso.',
    providers: 'Nessun servizio attivo di default',
  },
  {
    key: 'marketing',
    title: 'Cookie di marketing e profilazione',
    badge: 'Non attivi',
    description:
      'Utilizzati per personalizzare comunicazioni pubblicitarie su siti terzi. Questo sito non installa cookie di profilazione pubblicitaria.',
    providers: 'Nessun servizio attivo',
  },
];

export function CookieBanner() {
  const {
    consent,
    preferences,
    bannerVisible,
    modalOpen,
    acceptAll,
    rejectAll,
    closeWithDefaults,
    saveCustom,
    openPreferences,
    closePreferences,
  } = useCookieConsent();

  const [draft, setDraft] = useState<Omit<CookiePreferences, 'necessary'>>({
    maps: preferences.maps,
    analytics: preferences.analytics,
    marketing: preferences.marketing,
  });

  useEffect(() => {
    if (modalOpen) {
      setDraft({
        maps: preferences.maps,
        analytics: preferences.analytics,
        marketing: preferences.marketing,
      });
    }
  }, [modalOpen, preferences]);

  useEffect(() => {
    if (!modalOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [modalOpen]);

  return (
    <>
      {/* GDPR / Garante Privacy 2021 First-Visit Banner */}
      {bannerVisible && (
        <aside
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-banner-title"
          aria-describedby="cookie-banner-desc"
          className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-[var(--color-primary)] bg-white shadow-[0_-16px_48px_rgba(17,17,17,0.16)]"
        >
          <div className="mx-auto max-w-[1440px] px-6 py-6 lg:px-12 lg:py-7">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl pr-8">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[var(--color-accent-warm)]" />
                  <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
                    INFORMATIVA PRIVACY &amp; COOKIE (REG. UE 2016/679)
                  </p>
                </div>

                <h2
                  id="cookie-banner-title"
                  className="font-display mt-2 text-2xl text-[var(--color-primary)]"
                >
                  Rispettiamo la tua privacy
                </h2>

                <p
                  id="cookie-banner-desc"
                  className="mt-2 text-sm leading-relaxed text-[var(--color-ink-soft)]"
                >
                  Utilizziamo <strong>cookie tecnici necessari</strong> al corretto funzionamento
                  del sito e, solo previo tuo consenso esplicito, contenuti esterni di terze parti
                  (come le <strong>mappe interattive Google Maps</strong>). Chiudendo questo banner
                  con il tasto <strong>×</strong> o cliccando <strong>Rifiuta tutti</strong>{' '}
                  continuerai la navigazione con i soli cookie tecnici. Puoi modificare la tua
                  scelta in qualsiasi momento dal footer. Consulta la{' '}
                  <Link
                    to="/privacy-policy"
                    className="font-medium text-[var(--color-primary)] underline underline-offset-2 hover:text-[var(--color-accent-warm)]"
                  >
                    Privacy Policy
                  </Link>{' '}
                  e la{' '}
                  <Link
                    to="/cookie-policy"
                    className="font-medium text-[var(--color-primary)] underline underline-offset-2 hover:text-[var(--color-accent-warm)]"
                  >
                    Cookie Policy
                  </Link>
                  .
                </p>
              </div>

              {/* Equal-Prominence Buttons (Garante Privacy — No Dark Patterns) */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap lg:shrink-0">
                <button
                  type="button"
                  onClick={rejectAll}
                  className="btn-editorial btn-editorial-outline min-h-[44px] px-5 py-2.5 text-[11px]"
                >
                  Rifiuta tutti
                </button>
                <button
                  type="button"
                  onClick={openPreferences}
                  className="btn-editorial btn-editorial-outline min-h-[44px] px-5 py-2.5 text-[11px]"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>Personalizza</span>
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="btn-editorial btn-editorial-solid min-h-[44px] px-5 py-2.5 text-[11px]"
                >
                  Accetta tutti
                </button>
              </div>
            </div>

            {/* Garante Privacy Mandatory Close Button (keeps default = necessary only) */}
            <button
              type="button"
              onClick={closeWithDefaults}
              aria-label="Chiudi banner e continua solo con i cookie tecnici necessari"
              title="Chiudi e mantieni solo i cookie tecnici"
              className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[var(--color-hairline)] text-[var(--color-muted)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </aside>
      )}

      {/* Granular Cookie Preferences Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) closePreferences();
          }}
        >
          <div className="flex max-h-[90vh] w-full max-w-2xl flex-col border border-[var(--color-stone-border)] bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-[var(--color-hairline)] px-6 py-5 sm:px-8">
              <div>
                <p className="font-mono-label text-[10px] text-[var(--color-accent-warm)]">
                  CENTRO PREFERENZE COOKIE · GDPR
                </p>
                <h2
                  id="cookie-modal-title"
                  className="font-display mt-1 text-2xl text-[var(--color-primary)]"
                >
                  Gestisci le tue preferenze
                </h2>
              </div>
              <button
                type="button"
                onClick={closePreferences}
                aria-label="Chiudi finestra preferenze cookie"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[var(--color-hairline)] text-[var(--color-muted)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6 sm:px-8">
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                Scegli quali categorie di cookie e contenuti esterni autorizzare. I cookie tecnici
                sono indispensabili per la navigazione e la memorizzazione delle tue scelte. Per i
                dettagli completi consulta la{' '}
                <Link
                  to="/cookie-policy"
                  onClick={closePreferences}
                  className="font-medium text-[var(--color-primary)] underline"
                >
                  Cookie Policy
                </Link>
                .
              </p>

              {/* Strictly Necessary Category (Always Active) */}
              <div className="border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg text-[var(--color-primary)]">
                        Cookie tecnici e necessari
                      </h3>
                      <span className="font-mono-label bg-[var(--color-primary)] px-2 py-0.5 text-[10px] text-white">
                        Sempre attivi
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">
                      Indispensabili per garantire la navigazione sicura, il routing delle pagine e
                      la memorizzazione della tua scelta sul consenso cookie (chiave locale{' '}
                      <code className="font-mono">dg_spaces_cookie_consent_v1</code>, durata 6
                      mesi). Non richiedono consenso preventivo ai sensi dell&rsquo;art. 122 D.Lgs.
                      196/2003.
                    </p>
                  </div>
                </div>
              </div>

              {/* Optional Categories */}
              {OPTIONAL_CATEGORIES.map((cat) => {
                const enabled = draft[cat.key];
                return (
                  <div
                    key={cat.key}
                    className="border border-[var(--color-hairline)] bg-white p-5 transition-colors hover:border-[var(--color-stone-border)]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-lg text-[var(--color-primary)]">
                            {cat.title}
                          </h3>
                          <span className="font-mono-label bg-[var(--color-stone)] px-2 py-0.5 text-[10px] text-[var(--color-ink-soft)]">
                            {cat.badge}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">
                          {cat.description}
                        </p>
                        <p className="mt-2 font-mono text-[11px] text-[var(--color-muted)]">
                          Fornitore: {cat.providers}
                        </p>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={enabled}
                        aria-label={`Attiva o disattiva ${cat.title}`}
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            [cat.key]: !prev[cat.key],
                          }))
                        }
                        className={`relative mt-1 inline-flex h-7 w-12 shrink-0 cursor-pointer items-center border transition-colors ${
                          enabled
                            ? 'border-[var(--color-primary)] bg-[var(--color-primary)]'
                            : 'border-[var(--color-stone-border)] bg-[var(--color-stone)]'
                        }`}
                      >
                        <span
                          className={`inline-block h-5 w-5 bg-white transition-transform ${
                            enabled ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                );
              })}

              {/* Consent Proof Audit Box (Art. 7 GDPR Accountability) */}
              {consent && (
                <div className="border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-4 text-xs text-[var(--color-muted)]">
                  <p className="font-mono-label text-[10px] text-[var(--color-primary)]">
                    REGISTRO DEL CONSENSO ATTUALE
                  </p>
                  <p className="mt-1.5 font-mono text-[11px]">
                    ID: {consent.consentId} · Versione policy: {CONSENT_POLICY_VERSION}
                    <br />
                    Registrato il:{' '}
                    {new Intl.DateTimeFormat('it-IT', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    }).format(new Date(consent.timestamp))}{' '}
                    · Validità fino al:{' '}
                    {new Intl.DateTimeFormat('it-IT', { dateStyle: 'medium' }).format(
                      new Date(consent.expiresAt),
                    )}
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer Actions */}
            <div className="flex flex-col gap-2.5 border-t border-[var(--color-hairline)] bg-[var(--color-canvas)] px-6 py-4 sm:flex-row sm:justify-between sm:px-8">
              <button
                type="button"
                onClick={rejectAll}
                className="btn-editorial btn-editorial-outline min-h-[44px] px-4 py-2 text-[11px]"
              >
                Solo tecnici
              </button>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => saveCustom(draft)}
                  className="btn-editorial btn-editorial-outline min-h-[44px] px-5 py-2 text-[11px]"
                >
                  Salva preferenze
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="btn-editorial btn-editorial-solid min-h-[44px] px-5 py-2 text-[11px]"
                >
                  Accetta tutti
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
