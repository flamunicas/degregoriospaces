import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Instagram, Facebook, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { Layout } from '../components/Layout';
import { PageHeader } from '../components/PageHeader';
import { SITE_INFO } from '../data/site';

export function ContattiPage() {
  const [searchParams] = useSearchParams();
  const presetAmbiente = searchParams.get('ambiente') ?? '';
  const presetProdotto = searchParams.get('prodotto') ?? '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [ambiente, setAmbiente] = useState(presetAmbiente || (presetProdotto ? 'Outlet Showroom' : 'Progetto casa completa'));
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('Mattina (09:30 – 13:00)');
  const [message, setMessage] = useState(
    presetProdotto
      ? `Buongiorno, desidero ricevere informazioni sulla disponibilità della proposta Outlet: ${presetProdotto}.`
      : '',
  );
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('Compila nome, email e numero di telefono per permetterci di ricontattarti.');
      return;
    }
    if (!privacyAccepted) {
      setError('Accetta l’informativa sulla privacy per inviare la richiesta.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <Layout>
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contatti' }]}
        eyebrow="SHOWROOM & APPUNTAMENTI"
        title="Vuoi progettare la tua casa?"
        description="Vieni a trovarci nel nostro showroom a Mignano Monte Lungo oppure prenota una consulenza dedicata: ti accompagneremo dal primo confronto alle scelte finali."
      />

      {/* Castelli /contatti 2-Column Architectural Split */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-12">
          {/* Left 5 Cols: Showroom Info */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
                DOVE SIAMO
              </p>
              <h2 className="font-display mt-3 text-3xl text-[var(--color-primary)]">
                Showroom De Gregorio Spaces
              </h2>
              <p className="mt-4 flex items-start gap-3 text-base text-[var(--color-ink-soft)]">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent-warm)]" />
                <span>
                  {SITE_INFO.addressStreet}
                  <br />
                  {SITE_INFO.addressCity}
                </span>
              </p>
              <p className="mt-3 text-sm text-[var(--color-muted)]">
                {SITE_INFO.parkingNote}. Facilmente raggiungibile da Cassino, Venafro, Caserta,
                Isernia e Frosinone.
              </p>

              <div className="mt-6">
                <a
                  href={SITE_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial btn-editorial-outline"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Vieni a trovarci</span>
                </a>
              </div>
            </div>

            <div className="space-y-4 border-t border-[var(--color-hairline)] pt-8">
              <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
                RECAPITI DIRETTI
              </p>

              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center gap-3 text-lg font-medium text-[var(--color-primary)] transition-colors hover:text-[var(--color-accent-warm)]"
              >
                <Phone className="h-5 w-5 text-[var(--color-muted)]" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>

              <a
                href={SITE_INFO.emailHref}
                className="flex items-center gap-3 text-base text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-primary)]"
              >
                <Mail className="h-5 w-5 text-[var(--color-muted)]" />
                <span>{SITE_INFO.email}</span>
              </a>

              <p className="pt-2 text-sm text-[var(--color-muted)]">{SITE_INFO.hoursNote}.</p>
            </div>

            <div className="border-t border-[var(--color-hairline)] pt-8">
              <p className="font-mono-label mb-4 text-[11px] text-[var(--color-muted)]">
                SEGUICI SUI SOCIAL
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={SITE_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--color-stone-border)] px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)] transition-colors hover:border-[var(--color-primary)]"
                >
                  <Instagram className="h-4 w-4" />
                  <span>Instagram</span>
                </a>
                <a
                  href={SITE_INFO.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--color-stone-border)] px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)] transition-colors hover:border-[var(--color-primary)]"
                >
                  <Facebook className="h-4 w-4" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Castelli-Inspired Appointment Booking Form */}
          <div className="border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-7 sm:p-10 lg:col-span-7">
            <p className="font-mono-label text-[11px] text-[var(--color-accent-warm)]">
              PRENOTA UN APPUNTAMENTO
            </p>
            <h2 className="font-display mt-2 text-3xl text-[var(--color-primary)]">
              Richiedi una consulenza personalizzata
            </h2>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Compila il modulo: un nostro arredatore ti ricontatterà per confermare l&rsquo;orario
              e preparare la tua consulenza in showroom.
            </p>

            {submitted ? (
              <div
                role="status"
                className="mt-8 border border-[var(--color-success)]/30 bg-white p-8 text-center"
              >
                <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--color-success)]" />
                <h3 className="font-display mt-4 text-2xl text-[var(--color-primary)]">
                  Richiesta inviata con successo
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                  Grazie <strong>{name}</strong>! Abbiamo registrato la tua richiesta per{' '}
                  <strong>{ambiente}</strong>
                  {date ? (
                    <>
                      {' '}
                      (data indicativa:{' '}
                      <span className="whitespace-nowrap">
                        {new Intl.DateTimeFormat('it-IT', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        }).format(new Date(`${date}T12:00:00`))}
                      </span>
                      , {timeSlot})
                    </>
                  ) : (
                    ''
                  )}
                  . Ti ricontatteremo al più presto al numero <strong>{phone}</strong> o via email
                  a <strong>{email}</strong>.
                </p>
                <div className="mt-6 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="btn-editorial btn-editorial-outline"
                  >
                    Invia un&rsquo;altra richiesta
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                {error && (
                  <div
                    role="alert"
                    className="border border-[var(--color-danger)]/40 bg-red-50 px-4 py-3 text-sm text-[var(--color-danger)]"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono-label mb-2 block text-[11px] text-[var(--color-primary)]"
                    >
                      Nome e Cognome *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Es. Marco Rossi"
                      className="min-h-[48px] w-full border border-[var(--color-stone-border)] bg-white px-4 text-sm text-[var(--color-primary)] transition-colors focus:border-[var(--color-primary)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="font-mono-label mb-2 block text-[11px] text-[var(--color-primary)]"
                    >
                      Telefono *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Es. 333 123 4567"
                      className="min-h-[48px] w-full border border-[var(--color-stone-border)] bg-white px-4 text-sm text-[var(--color-primary)] transition-colors focus:border-[var(--color-primary)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono-label mb-2 block text-[11px] text-[var(--color-primary)]"
                    >
                      Indirizzo Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nome@esempio.it"
                      className="min-h-[48px] w-full border border-[var(--color-stone-border)] bg-white px-4 text-sm text-[var(--color-primary)] transition-colors focus:border-[var(--color-primary)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-ambiente"
                      className="font-mono-label mb-2 block text-[11px] text-[var(--color-primary)]"
                    >
                      Ambiente di interesse
                    </label>
                    <select
                      id="contact-ambiente"
                      value={ambiente}
                      onChange={(e) => setAmbiente(e.target.value)}
                      className="min-h-[48px] w-full border border-[var(--color-stone-border)] bg-white px-4 text-sm text-[var(--color-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                    >
                      <option value="Progetto casa completa">Progetto casa completa</option>
                      <option value="Cucine">Cucine</option>
                      <option value="Zona Giorno">Zona Giorno</option>
                      <option value="Divani">Divani &amp; Poltrone</option>
                      <option value="Zona Notte">Zona Notte &amp; Materassi</option>
                      <option value="Camerette">Camerette</option>
                      <option value="Bagni">Arredo Bagno</option>
                      <option value="Outlet Showroom">Outlet Showroom</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-date"
                      className="font-mono-label mb-2 block text-[11px] text-[var(--color-primary)]"
                    >
                      Data preferita (facoltativa)
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="min-h-[48px] w-full border border-[var(--color-stone-border)] bg-white px-4 text-sm text-[var(--color-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-slot"
                      className="font-mono-label mb-2 block text-[11px] text-[var(--color-primary)]"
                    >
                      Fascia oraria
                    </label>
                    <select
                      id="contact-slot"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="min-h-[48px] w-full border border-[var(--color-stone-border)] bg-white px-4 text-sm text-[var(--color-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                    >
                      <option value="Mattina (09:30 – 13:00)">Mattina (09:30 – 13:00)</option>
                      <option value="Pomeriggio (15:30 – 19:30)">Pomeriggio (15:30 – 19:30)</option>
                      <option value="Indifferente">Indifferente</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-mono-label mb-2 block text-[11px] text-[var(--color-primary)]"
                  >
                    Come possiamo aiutarti?
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Raccontaci il tuo progetto, le dimensioni indicative o lo stile che desideri..."
                    className="w-full border border-[var(--color-stone-border)] bg-white p-4 text-sm text-[var(--color-primary)] focus:border-[var(--color-primary)] focus:outline-none"
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[var(--color-muted)]">
                  <input
                    type="checkbox"
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[var(--color-primary)]"
                  />
                  <span>
                    Ho letto e accetto la{' '}
                    <Link to="/privacy" className="underline hover:text-[var(--color-primary)]">
                      Privacy Policy
                    </Link>{' '}
                    per il trattamento dei dati necessari a rispondere alla mia richiesta.
                  </span>
                </label>

                <button type="submit" className="btn-editorial btn-editorial-solid w-full sm:w-auto">
                  Invia richiesta di appuntamento
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Full-Width Map Embed */}
      <section aria-label="Mappa sede showroom" className="border-t border-[var(--color-hairline)]">
        <iframe
          title="Mappa showroom De Gregorio Spaces"
          src={SITE_INFO.mapsEmbedUrl}
          className="h-[420px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </Layout>
  );
}
