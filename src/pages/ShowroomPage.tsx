import { Link } from 'react-router-dom';
import { ArrowRight, Car, MapPin, Navigation } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { ProjectCtaSection } from '../components/ProjectCtaSection';
import { DIRECTIONS, SITE_INFO } from '../data/site';

export function ShowroomPage() {
  return (
    <Layout>
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Showroom' }]}
        eyebrow="MIGNANO MONTE LUNGO (CE) · VIA CASILINA, 40"
        title="Scopri il nostro spazio espositivo di oltre 1.400 mq"
        description="Il luogo in cui le tue idee di casa prendono forma: tocca con mano materiali, prova sedute e cucine e lasciati guidare da tre generazioni di esperienza nel Made in Italy."
      />

      {/* Key Metrics Strip */}
      <section className="border-b border-[var(--color-hairline)] bg-[var(--color-canvas)]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-y divide-[var(--color-hairline)] lg:grid-cols-4 lg:divide-y-0">
          {[
            { value: '1.400+ mq', label: 'Superficie espositiva' },
            { value: '50+ anni', label: 'Storia e competenza' },
            { value: '3 generazioni', label: 'Cura familiare del cliente' },
            { value: '12+ Brand', label: 'Eccellenze Made in Italy' },
          ].map((stat) => (
            <div key={stat.label} className="px-6 py-8 text-center">
              <p className="font-display text-3xl text-[var(--color-primary)] sm:text-4xl">
                {stat.value}
              </p>
              <p className="font-mono-label mt-2 text-[11px] text-[var(--color-muted)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Split 1 (Castelli /azienda Alternating Editorial Layout) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-5">
            <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
              01 · L&rsquo;ESPERIENZA IN SHOWROOM
            </p>
            <h2 className="font-display mt-3 text-3xl leading-tight text-[var(--color-primary)] sm:text-4xl">
              Un&rsquo;esperienza su misura per te
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--color-muted)]">
              Durante la visita in showroom intraprenderai un percorso personalizzato attraverso
              stile, ergonomia ed eleganza. I nostri consulenti ti accompagnano dalla lettura della
              planimetria fino alla scelta dei materiali e delle finiture, offrendoti supporto
              esperto in ogni fase.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
              Che tu stia arredando una nuova casa o rinnovando un singolo ambiente, potrai
              confrontare dal vivo cucine, divani, armadiature e materassi certificati.
            </p>
            <div className="mt-8">
              <Link to="/contatti" className="btn-editorial btn-editorial-outline">
                Prenota la tua visita
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/10] overflow-hidden bg-[var(--color-stone)]">
              <img
                src="/images/showroom/showroom-1.jpg"
                alt="Interno showroom De Gregorio Spaces con divani e cucina"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Split 2 (Reversed) */}
      <section className="border-t border-[var(--color-hairline)] bg-[var(--color-canvas)] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="aspect-[16/10] overflow-hidden bg-[var(--color-stone)]">
              <img
                src="/images/showroom/showroom-2.jpg"
                alt="Esposizione cucine e finiture Made in Italy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
              02 · LA NOSTRA STORIA
            </p>
            <h2 className="font-display mt-3 text-3xl leading-tight text-[var(--color-primary)] sm:text-4xl">
              Tre generazioni di passione e cultura dell&rsquo;abitare
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--color-muted)]">
              Con oltre 50 anni di esperienza nel settore dell&rsquo;arredamento e tre generazioni
              dedicate alla cura del cliente, uniamo la sapienza artigianale della tradizione alle
              soluzioni più contemporanee del design italiano.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
              Nel nostro spazio espositivo trovi rivendite ufficiali di Stosa Cucine, IMAB Concept,
              Doimo Salotti, DoimoCityLine, Bontempi Casa, Felis, Marinelli Home, Magniflex e molte
              altre firme selezionate.
            </p>
            <div className="mt-8">
              <Link
                to="/brand"
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-primary)]"
              >
                <span>Esplora tutti i nostri brand</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Come Raggiungerci + Map */}
      <section className="border-t border-[var(--color-hairline)] bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
              COME RAGGIUNGERCI
            </p>
            <h2 className="font-display mt-3 text-3xl text-[var(--color-primary)] sm:text-4xl">
              Nel cuore tra Campania, Lazio e Molise
            </h2>
            <p className="mt-4 flex items-start gap-2.5 text-base text-[var(--color-ink-soft)]">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent-warm)]" />
              <span>{SITE_INFO.address}</span>
            </p>

            <div className="mt-8 divide-y divide-[var(--color-hairline)] border-t border-b border-[var(--color-hairline)]">
              {DIRECTIONS.map((dir) => (
                <div
                  key={dir.city}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-center sm:gap-4"
                >
                  <p className="font-display text-lg text-[var(--color-primary)] sm:col-span-4">
                    Da {dir.city}
                  </p>
                  <p className="font-mono text-xs font-bold text-[var(--color-accent-warm)] sm:col-span-3">
                    {dir.time}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--color-muted)] sm:col-span-5">
                    {dir.route}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3 bg-[var(--color-canvas)] p-4 text-sm text-[var(--color-ink-soft)]">
              <Car className="h-5 w-5 shrink-0 text-[var(--color-primary)]" />
              <span>{SITE_INFO.parkingNote}.</span>
            </div>

            <div className="mt-7">
              <a
                href={SITE_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial btn-editorial-outline"
              >
                <Navigation className="h-4 w-4" />
                <span>Apri indicazioni su Google Maps</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[420px] border border-[var(--color-hairline)] bg-[var(--color-stone)]">
              <iframe
                title="Mappa showroom De Gregorio Spaces — Via Casilina 40, Mignano Monte Lungo"
                src={SITE_INFO.mapsEmbedUrl}
                className="h-full min-h-[420px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <ProjectCtaSection />
    </Layout>
  );
}
