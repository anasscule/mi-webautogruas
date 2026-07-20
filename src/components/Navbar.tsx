import { useEffect, useState } from 'react';
import {
  Phone,
  Headset,
  ChevronRight,
  Menu,
  X,
  Globe,
  Newspaper,
  Wrench,
  Search,
  type LucideIcon,
} from 'lucide-react';
import { useActiveSection } from '../hooks';

type LinkDef = {
  id: string;
  label: string;
  icon?: LucideIcon;
  highlight?: boolean;
  green?: boolean;
  blue?: boolean;
  red?: boolean;
  orange?: boolean;
};

const links: LinkDef[] = [
  { id: 'inicio', label: 'Inicio', icon: Globe },
  { id: 'noticias', label: 'Noticias', icon: Newspaper, highlight: true },
  { id: 'servicios', label: 'Servicios', icon: Wrench, red: true },
  { id: 'autogruas', label: 'Solicita grúa', green: true },
  { id: 'coches-ocasion', label: 'Coches' },
  { id: 'horario', label: 'Horario' },
  { id: 'piezas-repuestos', label: 'Consultar piezas', icon: Search, blue: true },
  { id: 'contacto', label: 'Contacto', icon: Phone },
];

// Shown directly in the mobile header bar — arranged as a 3×2 grid
const mobileLinks: LinkDef[] = [
  { id: 'inicio', label: 'Inicio', icon: Globe, blue: true },
  { id: 'noticias', label: 'Noticias', icon: Newspaper, highlight: true },
  { id: 'servicios', label: 'Servicios', icon: Wrench, red: true },
  { id: 'autogruas', label: 'Grúa', green: true },
  { id: 'piezas-repuestos', label: 'Piezas', icon: Search, blue: true },
  { id: 'contacto', label: 'Contacto', icon: Phone, orange: true },
];

// Extra links shown only in the mobile dropdown menu
const mobileMenuLinks = [
  { id: 'coches-ocasion', label: 'Coches ocasión' },
  { id: 'autorizaciones', label: 'Certificaciones' },
  { id: 'horario', label: 'Horario y ubicación' },
];

const phones = [
  { label: '+34 649 870 725', href: 'tel:+34649870725' },
  { label: '+34 666 332 249', href: 'tel:+34666332249' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(links.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = (l: LinkDef) => {
    if (l.highlight) {
      return `bg-[#b64ed4] text-white font-bold shadow-md shadow-[#b64ed4]/40 hover:bg-[#a23db8] ${
        active === l.id ? 'ring-2 ring-white/40' : ''
      }`;
    }
    if (l.green) {
      return `inline-flex items-center gap-1 bg-[#25D366] text-white font-bold shadow-md shadow-[#25D366]/40 hover:bg-[#1ebe5a] ${
        active === l.id ? 'ring-2 ring-white/40' : ''
      }`;
    }
    if (l.blue) {
      return `bg-primary-500 text-white font-bold shadow-md shadow-primary-500/40 hover:bg-primary-400 ${
        active === l.id ? 'ring-2 ring-white/40' : ''
      }`;
    }
    if (l.red) {
      return `bg-red-500 text-white font-bold shadow-md shadow-red-500/40 hover:bg-red-400 ${
        active === l.id ? 'ring-2 ring-white/40' : ''
      }`;
    }
    return active === l.id
      ? 'text-primary-400 bg-white/5'
      : 'text-ink-200 hover:text-white hover:bg-white/5';
  };

  const mobileLinkClass = (l: LinkDef) => {
    if (l.highlight) {
      return `bg-[#b64ed4] text-white font-bold shadow-md shadow-[#b64ed4]/40 ${
        active === l.id ? 'ring-2 ring-white/40' : ''
      }`;
    }
    if (l.green) {
      return `bg-[#25D366] text-white font-bold shadow-md shadow-[#25D366]/40 ${
        active === l.id ? 'ring-2 ring-white/40' : ''
      }`;
    }
    if (l.blue) {
      return `bg-primary-500 text-white font-bold shadow-md shadow-primary-500/40 hover:bg-primary-400 ${
        active === l.id ? 'ring-2 ring-white/40' : ''
      }`;
    }
    if (l.red) {
      return `bg-red-500 text-white font-bold shadow-md shadow-red-500/40 hover:bg-red-400 ${
        active === l.id ? 'ring-2 ring-white/40' : ''
      }`;
    }
    if (l.orange) {
      return `bg-orange-500 text-white font-bold shadow-md shadow-orange-500/40 hover:bg-orange-400 ${
        active === l.id ? 'ring-2 ring-white/40' : ''
      }`;
    }
    return active === l.id
      ? 'text-primary-400 bg-white/5'
      : 'text-ink-200 hover:text-white hover:bg-white/5';
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <nav
        className={`mx-auto max-w-7xl px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? 'bg-ink-950/90 backdrop-blur-md shadow-lg shadow-black/30 border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        {/* Left: hamburger (mobile) + Logo */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden grid place-items-center w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
            aria-label="Menú"
          >
            {menuOpen ? <X className="w-5 h-5" strokeWidth={2.5} /> : <Menu className="w-5 h-5" strokeWidth={2.5} />}
          </button>

          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-2 sm:gap-3 group">
            <span className="relative group-hover:scale-105 transition-transform w-12 h-12 sm:w-16 sm:h-16 shrink-0 flex items-center justify-center rounded-2xl overflow-hidden bg-white shadow-md shadow-black/30">
              <img
                src="/images/logo/Diseno_sin_titulo_(1).png"
                alt="Autogruas y Desguaces Marín"
                className="w-full h-full object-cover"
              />
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-display font-extrabold text-white text-base sm:text-lg tracking-tight">
                Autogruas y Desguaces Marín
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-primary-400 font-semibold">
                Adra · Almería
              </span>
            </span>
          </a>
        </div>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${linkClass(l)}`}>
                {l.green && <ChevronRight className="w-3.5 h-3.5" strokeWidth={2.5} />}
                {l.icon && !l.green && <l.icon className="w-3.5 h-3.5" strokeWidth={2.5} />}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Help dropdown (desktop) */}
        <div className="relative hidden md:block">
          <button
            onClick={() => setHelpOpen((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-500 hover:bg-primary-400 text-white text-sm font-semibold shadow-lg shadow-primary-500/30 transition-colors"
          >
            <Headset className="w-4 h-4" strokeWidth={2.5} />
            ¿Necesitas ayuda?
          </button>
          {helpOpen && (
            <div className="absolute right-0 top-full mt-2 w-64 rounded-xl bg-ink-900 border border-white/10 shadow-2xl shadow-black/40 p-2">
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
          )}
        </div>

        {/* Mobile: 3×2 grid of direct links */}
        <ul className="md:hidden grid grid-cols-3 gap-1 max-w-[15rem]">
          {mobileLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`inline-flex items-center justify-center gap-1 px-1.5 py-1.5 rounded-lg text-[10px] font-medium transition-all w-full ${mobileLinkClass(l)}`}
              >
                {l.green && <ChevronRight className="w-3 h-3 shrink-0" strokeWidth={2.5} />}
                {l.icon && !l.green && <l.icon className="w-3 h-3 shrink-0" strokeWidth={2.5} />}
                <span className="truncate">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden mx-4 mt-1 rounded-2xl bg-ink-950/95 backdrop-blur-md border border-white/10 shadow-2xl shadow-black/40 p-3 animate-fade-up">
          {/* Phone numbers */}
          <p className="px-2 pt-1 pb-1.5 text-[10px] uppercase tracking-[0.2em] text-ink-400 font-semibold flex items-center gap-1.5">
            <Headset className="w-3 h-3 text-primary-400" strokeWidth={2.5} />
            Llámanos ahora
          </p>
          <div className="flex flex-col gap-1.5 mb-3">
            {phones.map((p) => (
              <a
                key={p.href}
                href={p.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group"
              >
                <span className="grid place-items-center w-9 h-9 rounded-lg bg-primary-500/15 text-primary-400 border border-primary-500/20 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                  <Phone className="w-4 h-4" strokeWidth={2.5} />
                </span>
                <span className="text-white text-sm font-semibold">{p.label}</span>
              </a>
            ))}
          </div>

          <div className="h-px bg-white/10 mb-3" />

          {/* Extra navigation links */}
          <p className="px-2 pb-1.5 text-[10px] uppercase tracking-[0.2em] text-ink-400 font-semibold">
            Secciones
          </p>
          <div className="flex flex-col gap-1">
            {mobileMenuLinks.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active === l.id
                    ? 'text-primary-400 bg-white/5'
                    : 'text-ink-200 hover:text-white hover:bg-white/5'
                }`}
              >
                {l.label}
                <ChevronRight className="w-4 h-4 text-ink-500" strokeWidth={2.5} />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
