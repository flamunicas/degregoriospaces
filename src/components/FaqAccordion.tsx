import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '../data/site';

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-[var(--color-hairline)] bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4">
            <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
              DOMANDE FREQUENTI
            </p>
            <h2 className="font-display mt-3 text-3xl leading-tight text-[var(--color-primary)] sm:text-4xl">
              Tutto quello che serve per iniziare il tuo progetto
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
              Risposte chiare su progettazione 3D, finanziamenti, tempi di consegna, montaggio e
              visita nel nostro showroom di Mignano Monte Lungo.
            </p>
          </div>

          {/* Right Accordion List */}
          <div className="divide-y divide-[var(--color-hairline)] border-t border-b border-[var(--color-hairline)] lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const triggerId = `faq-trigger-${idx}`;
              return (
                <div key={item.question}>
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[var(--color-accent-warm)]"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-[var(--color-muted)]">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-lg text-[var(--color-primary)] sm:text-xl">
                          {item.question}
                        </span>
                      </span>
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--color-hairline)] text-[var(--color-primary)]">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="pb-6 pl-9 pr-4 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
