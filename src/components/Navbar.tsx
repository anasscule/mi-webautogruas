import { useEffect, useRef, useState } from 'react';
import { Menu, X, Phone, Headset } from 'lucide-react';
import { useActiveSection } from '../hooks';

const links = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'coches-ocasion', label: 'Coches' },
  { id: 'autorizaciones', label: 'Autorizaciones' },
  { id: 'horario', label: 'Horario' },
  { id: 'contacto', label: 'Contacto' },
];

const phones = [
  { label: '+34 649 870 725', href: 'tel:+34649870725' },
  { label: '+34 666 332 249', href: 'tel:+34666332249' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const helpRef = useRef<HTMLDivElement>(null);
  const active = useActiveSection(links.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (helpRef.current && !helpRef.current.contains(e.target as Node)) {
        setHelpOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <nav
        className={`mx-auto max-w-7xl px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? 'bg-ink-950/90 backdrop-blur-md shadow-lg shadow-black/30 border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <span className="relative group-hover:scale-105 transition-transform w-12 h-12 sm:w-16 sm:h-16 shrink-0 flex items-center justify-center rounded-2xl overflow-hidden bg-white/5">
            <img
              src="/images/logo/sin_fondo.png"
              alt="Autogruas y Desguaces Marín"
              className="w-full h-full object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display font-extrabold text-white text-base sm:text-lg tracking-tight">
              Autogruas y Desguaces Marín
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-primary-400 font-semibold">
              Adra · Almería
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active === l.id
                    ? 'text-primary-400 bg-white/5'
                    : 'text-ink-200 hover:text-white hover:bg-white/5'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Help dropdown (desktop) */}
        <div ref={helpRef} className="relative hidden md:block">
          <button
            onClick={() => setHelpOpen((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-500 hover:bg-primary-400 text-white text-sm font-semibold shadow-lg shadow-primary-500/30 transition-colors"
          >
            <Headset className="w-4 h-4" strokeWidth={2.5} />
            ¿Necesitas ayuda?
          </button>
          <div
            className={`absolute right-0 top-full mt-2 w-64 origin-top-right transition-all duration-200 ${
              helpOpen
                ? 'opacity-100 scale-100 pointer-events-auto'
                : 'opacity-0 scale-95 pointer-events-none'
            }`}
          >
            <div className="rounded-xl bg-ink-900 border border-white/10 shadow-2xl shadow-black/40 p-2">
              <p className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-[0.2em] text-ink-400 font-semibold">
                Llámanos ahora
              </p>
              {phones.map((p) => (
                <a
                  key={p.href}
                  href={p.href}
                  className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/5 transition-colors group"
                >
                  <span className="grid place-items-center w-9 h-9 rounded-lg bg-primary-500/15 text-primary-400 border border-primary-500/20 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                    <Phone className="w-4 h-4" strokeWidth={2.5} />
                  </span>
                  <span className="text-white text-sm font-semibold">{p.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden grid place-items-center w-10 h-10 rounded-lg text-white hover:bg-white/10 transition-colors"
          aria-label="Abrir menú"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 bg-ink-950/95 backdrop-blur-md ${
          open ? 'max-h-[40rem] border-b border-white/5' : 'max-h-0'
        }`}
      >
        <div className="px-5 py-3 space-y-1">
          {/* Help row */}
          <div className="px-4 py-3 mb-1 rounded-lg bg-white/5">
            <p className="inline-flex items-center gap-2 text-ink-200 text-xs font-semibold uppercase tracking-wider mb-2">
              <Headset className="w-3.5 h-3.5 text-primary-400" strokeWidth={2.5} />
              ¿Necesitas ayuda? Llámanos
            </p>
            <div className="flex flex-col gap-2">
              {phones.map((p) => (
                <a
                  key={p.href}
                  href={p.href}
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-primary-500/15 border border-primary-500/30 text-primary-200 text-sm font-semibold"
                >
                  <Phone className="w-3.5 h-3.5" strokeWidth={2.5} />
                  {p.label}
                </a>
              ))}
            </div>
          </div>

          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                active === l.id
                  ? 'text-primary-400 bg-white/5'
                  : 'text-ink-200 hover:text-white hover:bg-white/5'
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
