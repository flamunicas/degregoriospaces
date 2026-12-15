import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react';
import { useCookieConsent } from '../context/CookieConsentContext';
import { AMBIENTI } from '../data/ambienti';
import { SITE_INFO } from '../data/site';

export function Footer() {
  const [showTop, setShowTop] = useState(false);
  const { openPreferences } = useCookieConsent();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--color-footer-bg)] text-white">
      <div className="mx-auto max-w-[1440px] px-6 pt-16 pb-12 lg:px-12 lg:pt-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="focus-light inline-block">
              <img
                src="/images/brand/logo-white.png"
                alt="De Gregorio Spaces"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="font-display mt-5 text-xl text-white/95">
              {SITE_INFO.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
              Showroom di arredamento Made in Italy di oltre 1.400 mq in Via Casilina 40, Mignano Montelungo CE 81049. Tre
              generazioni dedicate a cucine, living, divani, zona notte e progettazione 3D su misura.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram De Gregorio Spaces"
                className="focus-light inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white/80 transition-colors hover:border-white hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook De Gregorio Spaces"
                className="focus-light inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white/80 transition-colors hover:border-white hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Ambienti Column (Castelli-inspired framed architectural column) */}
          <div className="border-t border-white/12 pt-6 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <h2 className="font-display text-lg text-white">Ambienti</h2>
            <ul className="mt-5 space-y-2.5 text-sm text-white/75">
              {AMBIENTI.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`/ambienti/${item.slug}`}
                    className="focus-light inline-flex items-center gap-2 py-0.5 transition-colors hover:text-white"
                  >
                    <span className="font-mono text-[11px] text-white/40">{item.number}</span>
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom & Servizi Column */}
          <div className="border-t border-white/12 pt-6 lg:col-span-2 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <h2 className="font-display text-lg text-white">Azienda</h2>
            <ul className="mt-5 space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/showroom" className="focus-light py-0.5 transition-colors hover:text-white">
                  Showroom 1.400 mq
                </Link>
              </li>
              <li>
                <Link
                  to="/progettazione"
                  className="focus-light py-0.5 transition-colors hover:text-white"
                >
                  Progettazione 3D
                </Link>
              </li>
              <li>
                <Link to="/outlet" className="focus-light py-0.5 transition-colors hover:text-white">
                  Outlet &amp; Occasioni
                </Link>
              </li>
              <li>
                <Link to="/brand" className="focus-light py-0.5 transition-colors hover:text-white">
                  Brand Partner
                </Link>
              </li>
              <li>
                <Link to="/contatti" className="focus-light py-0.5 transition-colors hover:text-white">
                  Contatti e Appuntamento
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Location Column */}
          <div className="border-t border-white/12 pt-6 lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <h2 className="font-display text-lg text-white">Showroom &amp; Contatti</h2>
            <ul className="mt-5 space-y-3.5 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/50" />
                <span>
                  {SITE_INFO.addressStreet}
                  <br />
                  {SITE_INFO.addressCity}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-white/50" />
                <a
                  href={SITE_INFO.phoneHref}
                  className="focus-light transition-colors hover:text-white"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-white/50" />
                <a
                  href={SITE_INFO.emailHref}
                  className="focus-light transition-colors hover:text-white"
                >
                  {SITE_INFO.email}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-white/55">
              A 15–20 min da Cassino e Venafro · A 35–45 min da Caserta · {SITE_INFO.parkingNote}.
            </p>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-8 text-xs text-white/55 sm:flex-row sm:items-center sm:pr-16">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.name} ({SITE_INFO.legalEntity}) ·{' '}
            {SITE_INFO.address}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="focus-light transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/cookie-policy" className="focus-light transition-colors hover:text-white">
              Cookie Policy
            </Link>
            <button
              type="button"
              onClick={openPreferences}
              className="focus-light cursor-pointer underline-offset-2 transition-colors hover:text-white hover:underline"
            >
              Gestisci Cookie
            </button>
            <Link to="/contatti" className="focus-light transition-colors hover:text-white">
              Prenota Appuntamento
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Scroll-to-Top Button (Castelli Arreda Signature) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Torna in cima alla pagina"
        className={`focus-light fixed right-6 bottom-6 z-40 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[var(--color-primary)] text-white shadow-lg transition-all duration-300 hover:bg-[#2d2b29] ${
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </footer>
  );
}
