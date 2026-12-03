import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { SITE_INFO } from '../data/site';

export function PrivacyPage() {
  return (
    <Layout>
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy & Cookie Policy' }]}
        eyebrow="INFORMATIVA AI SENSI DEL REGOLAMENTO UE 2016/679 (GDPR)"
        title="Privacy & Cookie Policy"
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl space-y-10 px-6 text-sm leading-relaxed text-[var(--color-ink-soft)] sm:text-base">
          <div>
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              1. Titolare del trattamento
            </h2>
            <p className="mt-3">
              Il Titolare del trattamento dei dati personali è <strong>{SITE_INFO.legalEntity}</strong>{' '}
              ({SITE_INFO.name}), con sede legale in {SITE_INFO.legalAddress} e showroom in{' '}
              {SITE_INFO.address}. Per qualsiasi richiesta relativa ai propri dati personali è
              possibile scrivere a{' '}
              <a href={SITE_INFO.emailHref} className="underline">
                {SITE_INFO.email}
              </a>{' '}
              oppure chiamare il numero {SITE_INFO.phoneDisplay}.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              2. Finalità e base giuridica
            </h2>
            <p className="mt-3">
              I dati inseriti volontariamente tramite il modulo di contatto e prenotazione
              appuntamento (nome, email, telefono, preferenze di progetto) vengono trattati
              esclusivamente per rispondere alle richieste di consulenza, preventivazione e visita
              in showroom, ai sensi dell&rsquo;art. 6, par. 1, lett. b) del GDPR.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              3. Cookie tecnici e mappe incorporate
            </h2>
            <p className="mt-3">
              Questo sito utilizza esclusivamente cookie tecnici essenziali al corretto
              funzionamento della navigazione. Le mappe interattive sono fornite tramite Google Maps
              e possono comportare il trasferimento di dati tecnici verso i server del fornitore al
              caricamento della mappa.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-[var(--color-primary)]">
              4. Diritti dell&rsquo;interessato
            </h2>
            <p className="mt-3">
              In ogni momento l&rsquo;utente può esercitare i diritti di accesso, rettifica,
              cancellazione, limitazione e opposizione al trattamento previsti dagli artt. 15–22 del
              GDPR scrivendo a{' '}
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
