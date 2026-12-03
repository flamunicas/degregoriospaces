import { Check } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { ProjectCtaSection } from '../components/ProjectCtaSection';
import { PROCESS_STEPS } from '../data/site';

export function ProgettazionePage() {
  return (
    <Layout>
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Progettazione 3D' }]}
        eyebrow="SERVIZIO CHIAVI IN MANO · INCLUSO NEL PROGETTO"
        title="Progettiamo insieme i tuoi ambienti"
        description="Andiamo oltre la semplice scelta dei mobili: studiamo planimetria, luce, materiali e proporzioni con render 3D fotorealistici, sopralluogo tecnico e montaggio specializzato."
      />

      {/* Full-Width Architectural Banner */}
      <section className="bg-white pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="aspect-[21/9] overflow-hidden bg-[var(--color-stone)]">
            <img
              src="/images/progettazione/banner.jpg"
              alt="Studio di progettazione CAD e render 3D De Gregorio Spaces"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
                UN PERCORSO GUIDATO SENZA PENSIERI
              </p>
              <h2 className="font-display mt-3 text-3xl leading-tight text-[var(--color-primary)]">
                Realizziamo la casa su misura dei tuoi sogni
              </h2>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-[var(--color-muted)]">
              <p>
                Dietro ogni progetto c&rsquo;è un team che lavora con te e per te. Ascoltiamo il
                tuo modo di vivere gli spazi, valutiamo le potenzialità di ogni stanza e creiamo
                soluzioni pratiche ed estetiche che ti permettono di vedere in anticipo il
                risultato finale.
              </p>
              <ul className="space-y-2 pt-2 text-sm text-[var(--color-ink-soft)]">
                {[
                  'Render 3D fotorealistici con modifiche fino ad approvazione',
                  'Rilievo misure millimetrico e schede impianti incluse',
                  'Squadre di montaggio interne specializzate e assistenza continua',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Architectural Phases */}
      <section className="border-t border-[var(--color-hairline)] bg-[var(--color-canvas)] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] space-y-16 px-6 lg:space-y-24 lg:px-12">
          <div className="max-w-2xl">
            <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
              LE 4 FASI DEL METODO DE GREGORIO
            </p>
            <h2 className="font-display mt-3 text-3xl text-[var(--color-primary)] sm:text-4xl">
              Dalla prima idea alla consegna chiavi in mano
            </h2>
          </div>

          {PROCESS_STEPS.map((step, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <div
                key={step.id}
                className="grid grid-cols-1 items-center gap-10 border border-[var(--color-hairline)] bg-white p-6 lg:grid-cols-12 lg:gap-12 lg:p-10"
              >
                <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[16/10] overflow-hidden bg-[var(--color-stone)]">
                    <img
                      src={step.image}
                      alt={step.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                  <span className="font-mono-label text-xs text-[var(--color-accent-warm)]">
                    FASE {step.number}
                  </span>
                  <h3 className="font-display mt-3 text-3xl text-[var(--color-primary)]">
                    {step.fullTitle}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
                    {step.description}
                  </p>
                  <div className="mt-6 border-t border-[var(--color-hairline)] pt-5">
                    <p className="font-mono-label text-[10px] text-[var(--color-muted)]">
                      Cosa ricevi in questa fase
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[var(--color-primary)]">
                      {step.deliverable}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ProjectCtaSection
        eyebrow="INIZIA IL TUO PROGETTO 3D"
        title="Vuoi progettare la tua casa con noi?"
        description="Porta la tua planimetria o fissa una prima consulenza gratuita in showroom: trasformeremo le tue idee in un progetto su misura."
      />
    </Layout>
  );
}
