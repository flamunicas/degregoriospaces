import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { AMBIENTI } from '../data/ambienti';
import { OUTLET_PRODUCTS } from '../data/outlet';
import { SITE_INFO } from '../data/site';

interface HeaderProps {
  transparentOverHero?: boolean;
}

export function Header({ transparentOverHero = false }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAmbientiOpen, setMobileAmbientiOpen] = useState(true);
  const closeTimer = useRef<number | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isSolid = !transparentOverHero || scrolled || megaOpen || mobileOpen;

  const openMega = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 180);
  };

  const navLinkBase =
    'relative inline-flex items-center gap-1 whitespace-nowrap py-2 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200';

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isSolid
          ? 'bg-white/95 backdrop-blur-md border-b border-[var(--color-hairline)] text-[var(--color-primary)] shadow-[0_1px_12px_rgba(17,17,17,0.04)]'
          : 'bg-gradient-to-b from-black/50 via-black/22 to-transparent text-white'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-5 lg:px-12">
        {/* Brand Logo */}
        <Link
          to="/"
          className={`flex shrink-0 items-center py-2 ${isSolid ? '' : 'focus-light'}`}
          aria-label="De Gregorio Spaces — Torna alla Home"
        >
          <img
            src={isSolid ? '/images/brand/logo-black.png' : '/images/brand/logo-white.png'}
            alt="De Gregorio Spaces"
            className="h-5 w-auto max-w-[230px] object-contain transition-opacity duration-300 sm:h-6 sm:max-w-[270px] xl:max-w-[300px]"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Navigazione principale" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {/* Mega-Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              aria-controls="ambienti-mega-menu"
              onClick={() => setMegaOpen((prev) => !prev)}
              className={`${navLinkBase} cursor-pointer ${
                isSolid
                  ? 'text-[var(--color-primary)] hover:text-[var(--color-accent-warm)]'
                  : 'text-white/95 hover:text-white focus-light'
              }`}
            >
              <span>Ambienti</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  megaOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          <NavLink
            to="/showroom"
            className={({ isActive }) =>
              `${navLinkBase} ${
                isSolid
                  ? isActive
                    ? 'text-[var(--color-primary)] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[var(--color-primary)]'
                    : 'text-[var(--color-ink-soft)] hover:text-[var(--color-primary)]'
                  : 'text-white/90 hover:text-white focus-light'
              }`
            }
          >
            Showroom
          </NavLink>

          <NavLink
            to="/progettazione"
            className={({ isActive }) =>
              `${navLinkBase} ${
                isSolid
                  ? isActive
                    ? 'text-[var(--color-primary)] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[var(--color-primary)]'
                    : 'text-[var(--color-ink-soft)] hover:text-[var(--color-primary)]'
                  : 'text-white/90 hover:text-white focus-light'
              }`
            }
          >
            Progettazione
          </NavLink>

          <NavLink
            to="/outlet"
            className={({ isActive }) =>
              `${navLinkBase} ${
                isSolid
                  ? isActive
                    ? 'text-[var(--color-primary)] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[var(--color-primary)]'
                    : 'text-[var(--color-ink-soft)] hover:text-[var(--color-primary)]'
                  : 'text-white/90 hover:text-white focus-light'
              }`
            }
          >
            <span>Outlet</span>
            <span
              className={`ml-1 px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                isSolid
                  ? 'bg-[var(--color-stone)] text-[var(--color-primary)]'
                  : 'bg-white/20 text-white'
              }`}
            >
              {OUTLET_PRODUCTS.length}
            </span>
          </NavLink>

          <NavLink
            to="/brand"
            className={({ isActive }) =>
              `${navLinkBase} ${
                isSolid
                  ? isActive
                    ? 'text-[var(--color-primary)] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[var(--color-primary)]'
                    : 'text-[var(--color-ink-soft)] hover:text-[var(--color-primary)]'
                  : 'text-white/90 hover:text-white focus-light'
              }`
            }
          >
            Brand
          </NavLink>

          <NavLink
            to="/contatti"
            className={({ isActive }) =>
              `${navLinkBase} ${
                isSolid
                  ? isActive
                    ? 'text-[var(--color-primary)] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[var(--color-primary)]'
                    : 'text-[var(--color-ink-soft)] hover:text-[var(--color-primary)]'
                  : 'text-white/90 hover:text-white focus-light'
              }`
            }
          >
            Contatti
          </NavLink>
        </nav>

        {/* Right Action CTA */}
        <div className="hidden shrink-0 items-center lg:flex">
          <Link
            to="/contatti"
            className={`inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap border px-5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${
              isSolid
                ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white hover:bg-[#2b2927]'
                : 'border-white/80 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-[var(--color-primary)] focus-light'
            }`}
          >
            <span>Prenota visita</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione'}
          className={`inline-flex h-11 w-11 items-center justify-center lg:hidden ${
            isSolid ? 'text-[var(--color-primary)]' : 'text-white focus-light'
          }`}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Castelli-Style 4-Column Architectural Mega-Menu */}
      {megaOpen && (
        <div
          id="ambienti-mega-menu"
          onMouseEnter={openMega}
          onMouseLeave={scheduleCloseMega}
          className="hidden border-t border-[var(--color-hairline)] bg-white text-[var(--color-primary)] shadow-[0_24px_48px_rgba(17,17,17,0.1)] lg:block"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-12 py-10">
            {/* Column 1: Giorno */}
            <div className="col-span-3 border-r border-[var(--color-hairline)] pr-8">
              <p className="font-mono-label mb-4 text-[11px] text-[var(--color-muted)]">
                01 · Giorno &amp; Convivialità
              </p>
              <ul className="space-y-3">
                {AMBIENTI.slice(0, 3).map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/ambienti/${item.slug}`}
                      className="group flex items-baseline justify-between py-1 transition-colors hover:text-[var(--color-accent-warm)]"
                    >
                      <span className="font-display text-lg text-[var(--color-primary)] group-hover:text-[var(--color-accent-warm)]">
                        {item.name}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--color-muted)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--color-primary)]" />
                    </Link>
                    <p className="text-xs text-[var(--color-muted)] line-clamp-1">
                      {item.brands.slice(0, 3).join(' · ')}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Notte & Bagni */}
            <div className="col-span-3 border-r border-[var(--color-hairline)] pr-8">
              <p className="font-mono-label mb-4 text-[11px] text-[var(--color-muted)]">
                02 · Riposo &amp; Benessere
              </p>
              <ul className="space-y-3">
                {AMBIENTI.slice(3, 6).map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/ambienti/${item.slug}`}
                      className="group flex items-baseline justify-between py-1 transition-colors hover:text-[var(--color-accent-warm)]"
                    >
                      <span className="font-display text-lg text-[var(--color-primary)] group-hover:text-[var(--color-accent-warm)]">
                        {item.name}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--color-muted)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--color-primary)]" />
                    </Link>
                    <p className="text-xs text-[var(--color-muted)] line-clamp-1">
                      {item.brands.slice(0, 3).join(' · ')}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Percorsi */}
            <div className="col-span-3 border-r border-[var(--color-hairline)] pr-8">
              <p className="font-mono-label mb-4 text-[11px] text-[var(--color-muted)]">
                03 · Servizi &amp; Opportunità
              </p>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    to="/progettazione"
                    className="block py-1 font-medium text-[var(--color-primary)] hover:underline"
                  >
                    Progettazione 3D su misura
                  </Link>
                </li>
                <li>
                  <Link
                    to="/outlet"
                    className="block py-1 font-medium text-[var(--color-primary)] hover:underline"
                  >
                    Outlet Showroom · {OUTLET_PRODUCTS.length} Occasioni
                  </Link>
                </li>
                <li>
                  <Link
                    to="/brand"
                    className="block py-1 font-medium text-[var(--color-primary)] hover:underline"
                  >
                    I nostri Brand Partner
                  </Link>
                </li>
                <li>
                  <Link
                    to="/showroom"
                    className="block py-1 font-medium text-[var(--color-primary)] hover:underline"
                  >
                    Visita i 1.400 mq di esposizione
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Editorial Feature Card */}
            <div className="col-span-3">
              <Link
                to="/showroom"
                className="group relative block aspect-[4/3] overflow-hidden bg-[var(--color-stone)]"
              >
                <img
                  src="/images/showroom/showroom-1.jpg"
                  alt="Showroom De Gregorio Spaces — Via Casilina 40, Mignano Montelungo CE 81049"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="card-vignette absolute inset-0" />
                <div className="absolute inset-x-4 bottom-4 text-white">
                  <p className="font-mono-label text-[10px] text-white/80">Mignano Montelungo</p>
                  <p className="font-display text-lg">Showroom 1.400 mq →</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>

      {/* Mobile Navigation Drawer (rendered outside <header> so backdrop-filter never clips fixed positioning) */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto bg-white px-6 py-8 text-[var(--color-primary)] shadow-2xl lg:hidden">
          <nav aria-label="Navigazione mobile" className="flex flex-col divide-y divide-[var(--color-hairline)]">
            <div className="py-3">
              <button
                type="button"
                onClick={() => setMobileAmbientiOpen((v) => !v)}
                aria-expanded={mobileAmbientiOpen}
                className="flex w-full items-center justify-between py-2 text-left font-display text-2xl"
              >
                <span>Ambienti</span>
                <ChevronDown
                  className={`h-5 w-5 transition-transform ${mobileAmbientiOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileAmbientiOpen && (
                <ul className="mt-2 grid grid-cols-2 gap-2 pb-2">
                  {AMBIENTI.map((a) => (
                    <li key={a.slug}>
                      <Link
                        to={`/ambienti/${a.slug}`}
                        className="flex min-h-[44px] items-center justify-between border border-[var(--color-hairline)] px-3 text-sm font-medium"
                      >
                        <span>{a.name}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[var(--color-muted)]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Link to="/showroom" className="py-4 font-display text-2xl">
              Showroom
            </Link>
            <Link to="/progettazione" className="py-4 font-display text-2xl">
              Progettazione 3D
            </Link>
            <Link to="/outlet" className="flex items-center justify-between py-4 font-display text-2xl">
              <span>Outlet Showroom</span>
              <span className="bg-[var(--color-stone)] px-2 py-0.5 font-mono text-xs">
                {OUTLET_PRODUCTS.length}
              </span>
            </Link>
            <Link to="/brand" className="py-4 font-display text-2xl">
              Brand Partner
            </Link>
            <Link to="/contatti" className="py-4 font-display text-2xl">
              Contatti
            </Link>
          </nav>

          <div className="mt-8 space-y-4 border-t border-[var(--color-hairline)] pt-6">
            <Link to="/contatti" className="btn-editorial btn-editorial-solid w-full">
              Prenota una consulenza
            </Link>
            <a
              href={SITE_INFO.phoneHref}
              className="btn-editorial btn-editorial-outline w-full"
            >
              <Phone className="h-4 w-4" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
            <p className="text-center text-xs text-[var(--color-muted)]">{SITE_INFO.address}</p>
          </div>
        </div>
      )}
    </>
  );
}
