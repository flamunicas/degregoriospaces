import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { BrandMatrix } from '../components/BrandMatrix';
import { ProjectCtaSection } from '../components/ProjectCtaSection';

export function BrandPage() {
  return (
    <Layout>
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Brand Partner' }]}
        eyebrow="RIVENDITORE AUTORIZZATO MADE IN ITALY"
        title="Selezioniamo solo i migliori brand"
        description="Collaboriamo esclusivamente con aziende italiane certificate per qualità costruttiva, ricerca sui materiali e durata nel tempo: dalle cucine Stosa e IMAB Concept ai salotti Doimo, Felis e Marinelli Home."
      />

      <section className="bg-[var(--color-canvas)] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <BrandMatrix />

          <div className="mt-14 border border-[var(--color-hairline)] bg-white p-8 text-center sm:p-10">
            <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
              ELETTRODOMESTICI &amp; SUPERFICI TECNICHE
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              Completiamo i nostri progetti cucina e living con elettrodomestici e superfici di
              prima fascia tra cui <strong className="text-[var(--color-primary)]">Electrolux</strong>,{' '}
              <strong className="text-[var(--color-primary)]">Elica</strong>,{' '}
              <strong className="text-[var(--color-primary)]">Elleci</strong>,{' '}
              <strong className="text-[var(--color-primary)]">Haier</strong>,{' '}
              <strong className="text-[var(--color-primary)]">Beko</strong> e piani in gres
              porcellanato <strong className="text-[var(--color-primary)]">Laminam</strong>.
            </p>
          </div>
        </div>
      </section>

      <ProjectCtaSection
        title="Vuoi scoprire dal vivo i campionari e le finiture?"
        description="Nel nostro showroom di 1.400 mq puoi toccare materiali, legni masselli, tessuti, pelli e piani cucina di tutti i marchi che trattiamo."
      />
    </Layout>
  );
}
