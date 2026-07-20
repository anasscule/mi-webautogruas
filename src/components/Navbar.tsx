import { useEffect, useRef, useState } from 'react';
import { Menu, X, Phone, Headset } from 'lucide-react';
import { useActiveSection } from '../hooks';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

const links = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'noticias', label: 'Noticias', highlight: true },
  { id: 'servicios', label: 'Servicios' },
  { id: 'autogruas', label: 'Solicita grúa', whatsapp: true },
  { id: 'coches-ocasion', label: 'Coches' },
  { id: 'horario', label: 'Horario' },
  { id: 'contacto', label: 'Contacto' },
];

const WHATSAPP_NUMBER = '34649870725';
const WHATSAPP_MESSAGE =
  '👋 ¡Hola! Gracias por contactar con Autogruas Marín.\n' +
  '🚛 ¿Necesitas solicitar la recogida de un vehículo con grúa?\n' +
  'Para agilizar el servicio, por favor rellena este formulario y envíanoslo:\n' +
  '👤 Nombre y apellidos:\n' +
  '📞 Teléfono de contacto:\n' +
  '📍 Dirección o ubicación de recogida:\n' +
  '🚗 Marca y modelo del vehículo:\n' +
  '🎨 Color:\n' +
  '🔑 ¿Tiene llaves? Sí / No\n' +
  '📄 ¿Dispone de documentación? Sí / No\n' +
  '📸 Si es posible, envíanos una foto del vehículo.\n' +
  '💬 Una vez recibamos la información, te responderemos lo antes posible para organizar la recogida.\n' +
  '¡Gracias por confiar en Autogruas Marín! 🚛';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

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
                href={l.whatsapp ? WHATSAPP_URL : `#${l.id}`}
                target={l.whatsapp ? '_blank' : undefined}
                rel={l.whatsapp ? 'noopener noreferrer' : undefined}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  l.highlight
                    ? `bg-[#b64ed4] text-white font-bold shadow-md shadow-[#b64ed4]/40 hover:bg-[#a23db8] hover:shadow-lg hover:shadow-[#b64ed4]/50 ${
                        active === l.id ? 'ring-2 ring-white/40' : ''
                      }`
                    : l.whatsapp
                      ? `inline-flex items-center gap-1.5 bg-[#25D366] text-white font-bold shadow-md shadow-[#25D366]/40 hover:bg-[#1ebe5a] hover:shadow-lg hover:shadow-[#25D366]/50 ${
                          active === l.id ? 'ring-2 ring-white/40' : ''
                        }`
                      : active === l.id
                        ? 'text-primary-400 bg-white/5'
                        : 'text-ink-200 hover:text-white hover:bg-white/5'
                }`}
              >
                {l.whatsapp && <WhatsAppIcon className="w-4 h-4" />}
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
              href={l.whatsapp ? WHATSAPP_URL : `#${l.id}`}
              target={l.whatsapp ? '_blank' : undefined}
              rel={l.whatsapp ? 'noopener noreferrer' : undefined}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                l.highlight
                  ? 'bg-[#b64ed4] text-white font-bold text-center shadow-md shadow-[#b64ed4]/40'
                  : l.whatsapp
                    ? 'bg-[#25D366] text-white font-bold text-center shadow-md shadow-[#25D366]/40'
                    : active === l.id
                      ? 'text-primary-400 bg-white/5'
                      : 'text-ink-200 hover:text-white hover:bg-white/5'
              }`}
            >
              {l.whatsapp && <WhatsAppIcon className="w-4 h-4" />}
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
