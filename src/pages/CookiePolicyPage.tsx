import { Link } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, SlidersHorizontal, XCircle } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import {
  CONSENT_POLICY_VERSION,
  CONSENT_STORAGE_KEY,
  useCookieConsent,
} from '../context/CookieConsentContext';
import { SITE_INFO } from '../data/site';

export function CookiePolicyPage() {
  const { consent, preferences, openPreferences, rejectAll } = useCookieConsent();

  return (
    <Layout>
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Cookie Policy' }]}
        eyebrow="LINEE GUIDA GARANTE PRIVACY 10 GIUGNO 2021 · ART. 122 D.LGS. 196/2003"
        title="Informativa Estesa sui Cookie"
        description="Dettaglio trasparente di tutti i cookie, strumenti di archiviazione locale e contenuti esterni utilizzati da degregoriospaces.it, con gestione immediata del consenso."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-4xl space-y-12 px-6 text-sm leading-relaxed text-[var(--color-ink-soft)] sm:text-base">
          {/* Interactive Current Consent Status Panel */}
          <div className="border border-[var(--color-primary)] bg-[var(--color-canvas)] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[var(--color-accent-warm)]" />
                  <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
                    STATO ATTUALE DELLE TUE PREFERENZE
                  </p>
                </div>
                <h2 className="font-display mt-2 text-2xl text-[var(--color-primary)]">
                  Controllo immediato del consenso
                </h2>
                <p className="mt-2 text-xs text-[var(--color-muted)] sm:text-sm">
                  {consent ? (
                    <>
                      Preferenze registrate (ID{' '}
                      <code className="font-mono text-[var(--color-primary)]">
                        {consent.consentId}
                      </code>
                      , versione {CONSENT_POLICY_VERSION}). Puoi aggiornarle o revocarle in
                      qualsiasi momento.
                    </>
                  ) : (
                    <>
                      Nessun consenso opzionale ancora registrato: sono attivi esclusivamente i
                      cookie tecnici necessari.
                    </>
                  )}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 sm:shrink-0 sm:flex-row">
                <button
                  type="button"
                  onClick={openPreferences}
                  className="btn-editorial btn-editorial-solid min-h-[44px] px-5 py-2.5 text-[11px]"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>Modifica preferenze</span>
                </button>
                <button
                  type="button"
                  onClick={rejectAll}
                  className="btn-editorial btn-editorial-outline min-h-[44px] px-5 py-2.5 text-[11px]"
                >
                  Revoca non necessari
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--color-hairline)] pt-5 sm:grid-cols-4">
              {[
                { label: 'Tecnici necessari', active: true },
                { label: 'Google Maps', active: preferences.maps },
                { label: 'Statistiche', active: preferences.analytics },
                { label: 'Marketing', active: preferences.marketing },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 border border-[var(--color-hairline)] bg-white px-3 py-2.5 text-xs"
                >
                  {item.active ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-success)]" />
                  ) : (
                    <XCircle className="h-4 w-4 shrink-0 text-[var(--color-muted)]" />
                  )}
                  <span className="font-medium text-[var(--color-primary)]">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 1. Cosa sono i cookie */}
          <div>
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              1. Cosa sono i cookie e gli altri strumenti di tracciamento
            </h2>
            <p className="mt-3">
              I cookie sono piccoli file di testo che i siti visitati inviano al terminale
              dell&rsquo;utente (computer, smartphone o tablet), dove vengono memorizzati per poi
              essere ritrasmessi agli stessi siti alla visita successiva. Tecnologie affini, come
              il <code className="font-mono">localStorage</code> del browser, svolgono funzioni
              tecniche analoghe (ad esempio memorizzare la tua scelta sul consenso senza inviare
              dati superflui in rete).
            </p>
          </div>

          {/* 2. Categorie */}
          <div>
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              2. Categorie di cookie utilizzate su questo sito
            </h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-5">
              <li>
                <strong>Cookie e storage tecnici strettamente necessari (esenti da consenso):</strong>{' '}
                garantiscono la normale navigazione, la sicurezza e la conservazione delle
                preferenze privacy espresse dall&rsquo;utente. Ai sensi dell&rsquo;art. 122, comma
                1, del D.Lgs. 196/2003 non richiedono consenso preventivo.
              </li>
              <li>
                <strong>Contenuti esterni di terze parti — Google Maps (previo consenso):</strong>{' '}
                bloccati preventivamente fino a esplicita autorizzazione dell&rsquo;utente. Solo
                dopo l&rsquo;attivazione il browser carica la mappa interattiva dai server di Google
                Ireland Limited, che può installare cookie tecnici e di preferenza propri.
              </li>
              <li>
                <strong>Cookie analitici di profilazione e marketing:</strong> questo sito{' '}
                <strong>non installa</strong> cookie di profilazione pubblicitaria né pixel di
                tracciamento marketing.
              </li>
            </ul>
          </div>

          {/* 3. Tabella analitica */}
          <div>
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              3. Elenco analitico di cookie e tecnologie di archiviazione
            </h2>
            <div className="mt-4 overflow-x-auto border border-[var(--color-hairline)]">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[var(--color-hairline)] bg-[var(--color-canvas)]">
                    <th className="p-3.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-primary)]">
                      Nome / Tecnologia
                    </th>
                    <th className="p-3.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-primary)]">
                      Fornitore
                    </th>
                    <th className="p-3.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-primary)]">
                      Categoria
                    </th>
                    <th className="p-3.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-primary)]">
                      Finalità
                    </th>
                    <th className="p-3.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-primary)]">
                      Durata
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-hairline)]">
                  <tr>
                    <td className="p-3.5 font-mono text-xs">{CONSENT_STORAGE_KEY}</td>
                    <td className="p-3.5">{SITE_INFO.name} (prima parte)</td>
                    <td className="p-3.5">Tecnico / Necessario</td>
                    <td className="p-3.5">
                      Registra le scelte di consenso cookie espresse dall&rsquo;utente e l&rsquo;ID
                      di prova del consenso
                    </td>
                    <td className="p-3.5">6 mesi (180 giorni)</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-mono text-xs">
                      NID, CONSENT, AEC, SOCS (Google Maps iframe)
                    </td>
                    <td className="p-3.5">Google Ireland Ltd. (terza parte)</td>
                    <td className="p-3.5">Contenuti esterni (bloccato fino a consenso)</td>
                    <td className="p-3.5">
                      Visualizzazione mappa interattiva dello showroom in Via Casilina 40, Mignano Montelungo CE 81049 e
                      preferenze di visualizzazione di Google Maps
                    </td>
                    <td className="p-3.5">Sessione – 6 mesi (secondo policy Google)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 4. Servizi terzi */}
          <div>
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              4. Servizi di terze parti e link alle rispettive informative
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>Google Maps &amp; Google Fonts (Google Ireland Limited):</strong>{' '}
                <a
                  href="https://policies.google.com/privacy?hl=it"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  Informativa Privacy Google
                </a>{' '}
                ·{' '}
                <a
                  href="https://policies.google.com/technologies/cookies?hl=it"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  Tipi di cookie utilizzati da Google
                </a>
              </li>
              <li>
                <strong>Infrastruttura Hosting (Netlify, Inc.):</strong>{' '}
                <a
                  href="https://www.netlify.com/privacy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  Netlify Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* 5. Disabilitazione da browser */}
          <div>
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              5. Come gestire o disabilitare i cookie dal tuo browser
            </h2>
            <p className="mt-3">
              Oltre al pannello di gestione integrato in questo sito, puoi configurare o eliminare i
              cookie direttamente dalle impostazioni del tuo browser:
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {[
                {
                  name: 'Google Chrome',
                  href: 'https://support.google.com/chrome/answer/95647?hl=it',
                },
                {
                  name: 'Apple Safari',
                  href: 'https://support.apple.com/it-it/guide/safari/sfri11471/mac',
                },
                {
                  name: 'Mozilla Firefox',
                  href: 'https://support.mozilla.org/it/kb/protezione-antitracciamento-avanzata-firefox-desktop',
                },
                {
                  name: 'Microsoft Edge',
                  href: 'https://support.microsoft.com/it-it/microsoft-edge/eliminare-i-cookie-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09',
                },
              ].map((browser) => (
                <li key={browser.name}>
                  <a
                    href={browser.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block border border-[var(--color-hairline)] bg-[var(--color-canvas)] px-4 py-3 text-sm font-medium text-[var(--color-primary)] transition-colors hover:border-[var(--color-primary)]"
                  >
                    Guida gestione cookie — {browser.name} →
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 6. Riferimenti Titolare */}
          <div className="border-t border-[var(--color-hairline)] pt-8">
            <p>
              La presente Cookie Policy è parte integrante della{' '}
              <Link
                to="/privacy-policy"
                className="font-medium text-[var(--color-primary)] underline"
              >
                Privacy Policy di {SITE_INFO.name}
              </Link>
              . Per qualsiasi chiarimento o per esercitare i tuoi diritti GDPR scrivi a{' '}
              <a href={SITE_INFO.emailHref} className="underline">
                {SITE_INFO.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
