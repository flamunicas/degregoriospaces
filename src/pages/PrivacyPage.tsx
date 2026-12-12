import { Link } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { useCookieConsent } from '../context/CookieConsentContext';
import { SITE_INFO } from '../data/site';

export function PrivacyPage() {
  const { openPreferences } = useCookieConsent();

  return (
    <Layout>
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
        eyebrow="INFORMATIVA AI SENSI DEGLI ARTT. 13–14 REG. UE 2016/679 (GDPR)"
        title="Informativa sulla Privacy"
        description="Informazioni complete sul trattamento dei dati personali raccolti attraverso il sito web degregoriospaces.it e durante le richieste di consulenza presso lo showroom De Gregorio Spaces."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-4xl space-y-12 px-6 text-sm leading-relaxed text-[var(--color-ink-soft)] sm:text-base">
          {/* Quick Legal Meta Strip */}
          <div className="grid grid-cols-1 gap-4 border border-[var(--color-stone-border)] bg-[var(--color-canvas)] p-6 sm:grid-cols-3">
            <div>
              <p className="font-mono-label text-[10px] text-[var(--color-muted)]">Normativa</p>
              <p className="mt-1 font-medium text-[var(--color-primary)]">
                Reg. UE 2016/679 · D.Lgs. 196/2003
              </p>
            </div>
            <div>
              <p className="font-mono-label text-[10px] text-[var(--color-muted)]">Titolare</p>
              <p className="mt-1 font-medium text-[var(--color-primary)]">
                {SITE_INFO.legalEntity} ({SITE_INFO.name})
              </p>
            </div>
            <div>
              <p className="font-mono-label text-[10px] text-[var(--color-muted)]">
                Ultimo aggiornamento
              </p>
              <p className="mt-1 font-medium text-[var(--color-primary)]">Dicembre 2026</p>
            </div>
          </div>

          {/* 1. Titolare */}
          <div>
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              1. Titolare del Trattamento
            </h2>
            <p className="mt-3">
              Ai sensi degli artt. 13 e 14 del Regolamento (UE) 2016/679 (&ldquo;GDPR&rdquo;) e del
              D.Lgs. 30 giugno 2003, n. 196 (Codice Privacy, come modificato dal D.Lgs. 101/2018),
              il Titolare del trattamento dei dati personali è:
            </p>
            <div className="mt-4 border-l-2 border-[var(--color-primary)] bg-[var(--color-canvas)] p-5 text-sm">
              <p className="font-semibold text-[var(--color-primary)]">
                {SITE_INFO.legalEntity} — {SITE_INFO.name}
              </p>
              <p className="mt-1">Sede legale: {SITE_INFO.legalAddress}</p>
              <p>Showroom e sede operativa: {SITE_INFO.address}</p>
              <p>
                Telefono:{' '}
                <a href={SITE_INFO.phoneHref} className="underline">
                  {SITE_INFO.phoneDisplay}
                </a>{' '}
                · Email:{' '}
                <a href={SITE_INFO.emailHref} className="underline">
                  {SITE_INFO.email}
                </a>
              </p>
            </div>
          </div>

          {/* 2. Tipologie di dati */}
          <div>
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              2. Tipologie di dati personali trattati
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>Dati di navigazione e log tecnici:</strong> indirizzi IP, timestamp di
                accesso, user-agent del browser e parametri tecnici trasmessi implicitamente
                nell&rsquo;uso dei protocolli Internet, trattati dall&rsquo;infrastruttura di
                hosting per garantire sicurezza, integrità e corretto funzionamento del sito.
              </li>
              <li>
                <strong>Dati forniti volontariamente dall&rsquo;utente:</strong> nome e cognome,
                indirizzo email, numero di telefono, ambiente di interesse, data/fascia oraria
                indicativa e contenuto del messaggio inseriti tramite il modulo di contatto/appuntamento
                o inviati via email e telefono.
              </li>
              <li>
                <strong>Dati relativi alle preferenze cookie e contenuti esterni:</strong> stato del
                consenso espresso tramite il banner cookie, memorizzato localmente sul dispositivo
                dell&rsquo;utente; solo previo consenso esplicito, dati tecnici trasmessi a Google
                Ireland Ltd. per il caricamento delle mappe interattive.
              </li>
            </ul>
          </div>

          {/* 3. Finalità e Basi Giuridiche */}
          <div>
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              3. Finalità del trattamento, basi giuridiche e natura del conferimento
            </h2>
            <div className="mt-4 overflow-x-auto border border-[var(--color-hairline)]">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[var(--color-hairline)] bg-[var(--color-canvas)]">
                    <th className="p-3.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-primary)]">
                      Finalità
                    </th>
                    <th className="p-3.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-primary)]">
                      Base giuridica (GDPR)
                    </th>
                    <th className="p-3.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-primary)]">
                      Conferimento
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-hairline)]">
                  <tr>
                    <td className="p-3.5">
                      Rispondere a richieste di informazioni, consulenza 3D, disponibilità Outlet e
                      prenotazione appuntamenti in showroom
                    </td>
                    <td className="p-3.5">
                      Art. 6, par. 1, lett. <strong>b)</strong> — Esecuzione di misure
                      precontrattuali adottate su richiesta dell&rsquo;interessato
                    </td>
                    <td className="p-3.5">
                      Necessario per dare riscontro alla richiesta
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5">
                      Adempimento di obblighi amministrativi, contabili, fiscali e di legge connessi
                      a ordini e contratti di fornitura
                    </td>
                    <td className="p-3.5">
                      Art. 6, par. 1, lett. <strong>c)</strong> — Obbligo legale al quale è soggetto
                      il Titolare
                    </td>
                    <td className="p-3.5">Obbligatorio per legge</td>
                  </tr>
                  <tr>
                    <td className="p-3.5">
                      Sicurezza informatica, prevenzione abusi/spam e gestione tecnica del sito
                    </td>
                    <td className="p-3.5">
                      Art. 6, par. 1, lett. <strong>f)</strong> — Legittimo interesse del Titolare
                    </td>
                    <td className="p-3.5">Automatico nella navigazione</td>
                  </tr>
                  <tr>
                    <td className="p-3.5">
                      Caricamento di mappe interattive di terze parti (Google Maps) e cookie non
                      tecnici
                    </td>
                    <td className="p-3.5">
                      Art. 6, par. 1, lett. <strong>a)</strong> — Consenso libero, specifico e
                      revocabile dell&rsquo;interessato
                    </td>
                    <td className="p-3.5">Facoltativo (blocco preventivo attivo)</td>
                  </tr>
                  <tr>
                    <td className="p-3.5">
                      Invio occasionale di aggiornamenti su nuove collezioni o promozioni Outlet
                      (solo se selezionato nel modulo)
                    </td>
                    <td className="p-3.5">
                      Art. 6, par. 1, lett. <strong>a)</strong> — Consenso esplicito e separato
                    </td>
                    <td className="p-3.5">Facoltativo e revocabile in ogni momento</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 4. Modalità e Sicurezza */}
          <div>
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              4. Modalità del trattamento e misure di sicurezza
            </h2>
            <p className="mt-3">
              Il trattamento avviene con strumenti elettronici e cartacei nel rispetto dei principi
              di liceità, correttezza, trasparenza, minimizzazione dei dati ed esattezza (art. 5
              GDPR). Ai sensi dell&rsquo;art. 32 GDPR sono adottate misure tecniche e organizzative
              adeguate — inclusa la trasmissione cifrata HTTPS/TLS e l&rsquo;accesso limitato al
              personale autorizzato — per prevenire perdita, uso illecito o accessi non autorizzati.
              Non vengono effettuati processi decisionali automatizzati né profilazione ai sensi
              dell&rsquo;art. 22 GDPR.
            </p>
          </div>

          {/* 5. Destinatari */}
          <div>
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              5. Destinatari dei dati e Responsabili del trattamento
            </h2>
            <p className="mt-3">
              I dati personali non sono diffusi. Possono essere trattati esclusivamente da soggetti
              interni autorizzati e da fornitori esterni nominati, ove necessario, Responsabili del
              trattamento ai sensi dell&rsquo;art. 28 GDPR:
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>
                Fornitore di hosting e infrastruttura web (<strong>Netlify, Inc.</strong>) per
                l&rsquo;erogazione del sito e l&rsquo;eventuale recapito sicuro dei moduli.
              </li>
              <li>
                Fornitori di servizi di posta elettronica e manutenzione tecnica del sito web.
              </li>
              <li>
                <strong>Google Ireland Limited</strong>, esclusivamente qualora l&rsquo;utente
                acconsenta esplicitamente al caricamento delle mappe interattive Google Maps.
              </li>
              <li>
                Consulenti contabili, fiscali o legali e autorità pubbliche nei casi previsti dalla
                legge.
              </li>
            </ul>
          </div>

          {/* 6. Trasferimenti extra-UE */}
          <div>
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              6. Trasferimento di dati verso Paesi terzi (extra-UE)
            </h2>
            <p className="mt-3">
              Alcuni fornitori tecnologici (es. infrastruttura CDN/hosting o Google Maps previa
              attivazione) possono comportare il trattamento di dati tecnici negli Stati Uniti. Tali
              trasferimenti avvengono esclusivamente nel rispetto degli artt. 44–49 GDPR, sulla base
              di decisioni di adeguatezza della Commissione Europea (<strong>EU-U.S. Data Privacy
              Framework</strong>) o di <strong>Clausole Contrattuali Tipo (SCC)</strong> approvate
              dalla Commissione Europea.
            </p>
          </div>

          {/* 7. Conservazione */}
          <div>
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              7. Periodo di conservazione dei dati (Data Retention)
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>Richieste di contatto, preventivi e appuntamenti:</strong> conservati per il
                tempo strettamente necessario a evadere la richiesta e comunque non oltre{' '}
                <strong>24 mesi</strong> dall&rsquo;ultimo contatto, salvo instaurazione di rapporto
                contrattuale.
              </li>
              <li>
                <strong>Dati contrattuali, amministrativi e fiscali:</strong> conservati per{' '}
                <strong>10 anni</strong> dalla conclusione del rapporto, in conformità all&rsquo;art.
                2220 del Codice Civile.
              </li>
              <li>
                <strong>Consenso comunicazioni commerciali (se espresso):</strong> fino a revoca
                dell&rsquo;interessato e comunque non oltre <strong>24 mesi</strong>.
              </li>
              <li>
                <strong>Preferenze cookie:</strong> memorizzate per <strong>6 mesi</strong> (180
                giorni) in conformità alle Linee Guida del Garante Privacy del 10 giugno 2021.
              </li>
            </ul>
          </div>

          {/* 8. Diritti dell'interessato */}
          <div>
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              8. Diritti dell&rsquo;interessato (artt. 15–22 GDPR) e reclamo al Garante
            </h2>
            <p className="mt-3">
              In qualsiasi momento puoi esercitare gratuitamente i seguenti diritti scrivendo a{' '}
              <a href={SITE_INFO.emailHref} className="font-medium underline">
                {SITE_INFO.email}
              </a>
              :
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              <li>
                <strong>Accesso (art. 15):</strong> ottenere conferma dell&rsquo;esistenza di dati
                che ti riguardano e riceverne copia.
              </li>
              <li>
                <strong>Rettifica (art. 16) e Cancellazione / Oblio (art. 17):</strong> aggiornare
                dati inesatti o chiederne la cancellazione nei casi previsti.
              </li>
              <li>
                <strong>Limitazione (art. 18) e Portabilità (art. 20):</strong> limitare il
                trattamento o ricevere i dati in formato strutturato di uso comune.
              </li>
              <li>
                <strong>Opposizione (art. 21) e Revoca del consenso (art. 7):</strong> opporti al
                trattamento basato su legittimo interesse o revocare in ogni momento qualsiasi
                consenso prestato, senza pregiudicare la liceità del trattamento precedente.
              </li>
            </ul>
            <p className="mt-4">
              Qualora ritenga che il trattamento violi la normativa vigente, l&rsquo;interessato ha
              inoltre il diritto di proporre reclamo all&rsquo;autorità di controllo competente:{' '}
              <strong>Garante per la Protezione dei Dati Personali</strong> — Piazza Venezia 11,
              00187 Roma —{' '}
              <a
                href="https://www.garanteprivacy.it"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                www.garanteprivacy.it
              </a>{' '}
              (art. 77 GDPR).
            </p>
          </div>

          {/* 9. Cookie & Minori */}
          <div className="border-t border-[var(--color-hairline)] pt-8">
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              9. Cookie, minori e aggiornamenti
            </h2>
            <p className="mt-3">
              I servizi offerti da questo sito non sono rivolti a minori di 14 anni (art. 8 GDPR e
              art. 2-quinquies D.Lgs. 196/2003). Per l&rsquo;elenco completo dei cookie e delle
              tecnologie utilizzate consulta la nostra{' '}
              <Link to="/cookie-policy" className="font-medium text-[var(--color-primary)] underline">
                Cookie Policy estesa
              </Link>
              . Il Titolare si riserva il diritto di aggiornare la presente informativa in caso di
              modifiche normative o tecniche.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={openPreferences}
                className="btn-editorial btn-editorial-outline"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Gestisci preferenze cookie</span>
              </button>
              <Link to="/cookie-policy" className="btn-editorial btn-editorial-solid">
                Leggi la Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
