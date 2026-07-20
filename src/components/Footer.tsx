import { Phone, MapPin, Clock, Mail, Instagram, Facebook } from 'lucide-react';

const socials = [
  {
    label: 'Instagram',
    handle: '@autogruasmarin',
    href: 'https://instagram.com/autogruasmarin',
    icon: Instagram,
  },
  {
    label: 'TikTok',
    handle: 'autogruasmarin1',
    href: 'https://tiktok.com/@autogruasmarin1',
    icon: ({ className }: { className?: string }) => (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    handle: 'Autogruas Marín SL',
    href: 'https://facebook.com/autogruasmarinsl',
    icon: Facebook,
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink-950 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-14 h-14 shrink-0 flex items-center justify-center rounded-2xl overflow-hidden bg-white/5">
                <img
                  src="/images/logo/sin_fondo.png"
                  alt="Autogruas y Desguaces Marín"
                  className="w-full h-full object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
                />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display font-extrabold text-white text-lg">
                  Autogruas y Desguaces Marín
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-primary-400 font-semibold">
                  Adra · Almería
                </span>
              </div>
            </div>
            <p className="text-ink-300 text-sm leading-relaxed max-w-md">
              Servicio integral de autogruas, gestión de vehículos al final de su
              vida útil, reciclaje de residuos, vehículos de ocasión, maquinaria,
              camiones y venta de piezas y repuestos. Profesionales y autorizados
              en Adra, Almería.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
              Contacto
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5 text-ink-300">
                <MapPin className="w-4 h-4 text-primary-400 mt-0.5 shrink-0" strokeWidth={2.2} />
                C. Cantera s/n, 04560 Adra, Almería
              </li>
              <li>
                <a href="tel:+34666332249" className="flex items-center gap-2.5 text-ink-300 hover:text-primary-400 transition-colors">
                  <Phone className="w-4 h-4 text-primary-400 shrink-0" strokeWidth={2.2} />
                  +34 666 332 249
                </a>
              </li>
              <li>
                <a href="tel:+34649870725" className="flex items-center gap-2.5 text-ink-300 hover:text-primary-400 transition-colors">
                  <Phone className="w-4 h-4 text-primary-400 shrink-0" strokeWidth={2.2} />
                  +34 649 870 725
                </a>
              </li>
              <li>
                <a href="mailto:ventas.automarin@gmail.com" className="flex items-center gap-2.5 text-ink-300 hover:text-primary-400 transition-colors">
                  <Mail className="w-4 h-4 text-primary-400 shrink-0" strokeWidth={2.2} />
                  ventas.automarin@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-ink-300">
                <Clock className="w-4 h-4 text-primary-400 mt-0.5 shrink-0" strokeWidth={2.2} />
                Lun–Vie 7–15
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
              Servicios
            </h4>
            <ul className="space-y-2 text-sm text-ink-300">
              <li><a href="#autogruas" className="hover:text-primary-400 transition-colors">Autogruas</a></li>
              <li><a href="#servicios" className="hover:text-primary-400 transition-colors">Gestión de residuos</a></li>
              <li><a href="#coches-ocasion" className="hover:text-primary-400 transition-colors">Vehículos de ocasión</a></li>
              <li><a href="#piezas-repuestos" className="hover:text-primary-400 transition-colors">Piezas y repuestos</a></li>
            </ul>
          </div>
        </div>

        {/* Socials */}
        <div className="mt-10 pt-6 border-t border-white/5">
          <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
            Síguenos
          </h4>
          <div className="flex flex-wrap gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-primary-500/40 hover:bg-white/[0.08] transition-colors"
              >
                <s.icon className="w-5 h-5 text-primary-400 group-hover:text-primary-300" />
                <div className="flex flex-col leading-tight">
                  <span className="text-white text-sm font-semibold">{s.label}</span>
                  <span className="text-ink-400 text-xs">{s.handle}</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Certifications strip */}
        <div className="mt-10 pt-8 border-t border-white/5">
          <p className="text-ink-500 text-xs uppercase tracking-widest mb-5 text-center">
            Certificaciones y cofinanciación
          </p>
          <div className="flex items-center justify-center">
            <img
              src="/images/logos/logo_certificado.png"
              alt="Junta de Andalucía · Unión Europea · Andalucía se mueve con Europa"
              className="h-16 sm:h-20 w-auto object-contain opacity-90 mix-blend-lighten"
            />
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-ink-400 text-xs">
            © {new Date().getFullYear()} Autogruas y Desguaces Marín · Centro CAT Autorizado · Depósito Judicial
          </p>
          <p className="text-ink-500 text-xs">
            Adra, Almería — Andalucía, España
          </p>
        </div>
      </div>
    </footer>
  );
}
