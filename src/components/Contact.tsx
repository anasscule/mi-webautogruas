import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from 'lucide-react';
import { useReveal } from '../hooks';

const socials = [
  { label: 'Instagram', handle: '@autogruasmarin', href: 'https://instagram.com/autogruasmarin', icon: Instagram },
  { label: 'TikTok', handle: 'autogruasmarin1', href: 'https://tiktok.com/@autogruasmarin1', icon: ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  ) },
  { label: 'Facebook', handle: 'Autogruas Marín SL', href: 'https://facebook.com/autogruasmarinsl', icon: Facebook },
];

export default function Contact() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="contacto" className="relative bg-ink-950 py-24 sm:py-32 overflow-hidden">
      <div className="absolute -bottom-32 right-0 w-[40rem] h-[40rem] rounded-full bg-primary-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8" ref={ref}>
        <div className="max-w-2xl mb-12 reveal">
          <span className="text-primary-400 text-xs font-bold uppercase tracking-[0.25em]">
            Contacto
          </span>
          <h2 className="mt-3 font-display font-extrabold text-white text-3xl sm:text-5xl tracking-tight">
            ¿Necesitas nuestros servicios? Llámanos
          </h2>
          <p className="mt-4 text-ink-300 text-lg leading-relaxed">
            Estamos disponibles para ti siempre que lo necesites. Contáctanos por
            teléfono o visítanos en nuestras instalaciones.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Contact methods */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Grúas y desguace: two phones grouped */}
            <div className="sm:col-span-2 p-6 rounded-2xl bg-gradient-to-br from-primary-500/20 to-primary-700/5 border border-primary-500/40 reveal">
              <div className="flex items-center gap-3 mb-4">
                <span className="grid place-items-center w-11 h-11 rounded-xl bg-primary-500 text-white shadow-lg shadow-primary-500/30">
                  <Phone className="w-5 h-5" strokeWidth={2.2} />
                </span>
                <div>
                  <p className="text-white text-base font-bold leading-tight">Grúas y desguace</p>
                  <p className="text-ink-400 text-xs uppercase tracking-wider font-semibold">Llámanos ahora</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="tel:+34666332249"
                  className="group flex items-center gap-3 px-4 py-3 rounded-xl bg-ink-950/60 border border-white/10 hover:border-primary-500/60 hover:bg-ink-950 transition-all"
                >
                  <span className="grid place-items-center w-9 h-9 rounded-lg bg-primary-500/15 text-primary-300 border border-primary-500/20 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                    <Phone className="w-4 h-4" strokeWidth={2.5} />
                  </span>
                  <span className="text-white text-base font-bold">+34 666 332 249</span>
                </a>
                <a
                  href="tel:+34649870725"
                  className="group flex items-center gap-3 px-4 py-3 rounded-xl bg-ink-950/60 border border-white/10 hover:border-primary-500/60 hover:bg-ink-950 transition-all"
                >
                  <span className="grid place-items-center w-9 h-9 rounded-lg bg-primary-500/15 text-primary-300 border border-primary-500/20 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                    <Phone className="w-4 h-4" strokeWidth={2.5} />
                  </span>
                  <span className="text-white text-base font-bold">+34 649 870 725</span>
                </a>
              </div>
            </div>

            {/* Piezas y recambios */}
            <a
              href="tel:+34677474490"
              className="group flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-700/5 border border-orange-500/40 hover:border-orange-500/70 transition-all hover:-translate-y-1 reveal"
            >
              <span className="grid place-items-center w-12 h-12 rounded-xl bg-orange-500 text-white shadow-lg shadow-orange-500/30 group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6" strokeWidth={2.2} />
              </span>
              <div>
                <p className="text-ink-400 text-xs uppercase tracking-wider font-semibold">
                  Piezas y recambios
                </p>
                <p className="text-white text-lg font-bold">+34 677 474 490</p>
              </div>
            </a>

            {/* Correo */}
            <a
              href="mailto:ventas.automarin@gmail.com"
              className="group flex items-center gap-4 p-6 rounded-2xl bg-ink-900/60 border border-white/10 hover:border-primary-500/40 hover:bg-ink-900 transition-all hover:-translate-y-1 reveal"
            >
              <span className="grid place-items-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-primary-400 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                <Mail className="w-6 h-6" strokeWidth={2.2} />
              </span>
              <div className="min-w-0">
                <p className="text-ink-400 text-xs uppercase tracking-wider font-semibold">
                  Correo
                </p>
                <p className="text-white text-base font-semibold leading-tight truncate">
                  ventas.automarin@gmail.com
                </p>
              </div>
            </a>

            {/* Dirección */}
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-ink-900/60 border border-white/10 reveal">
              <span className="grid place-items-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-accent-400">
                <MapPin className="w-6 h-6" strokeWidth={2.2} />
              </span>
              <div>
                <p className="text-ink-400 text-xs uppercase tracking-wider font-semibold">
                  Dirección
                </p>
                <p className="text-white text-base font-semibold leading-tight">
                  C. Cantera s/n, Adra
                </p>
              </div>
            </div>

            {/* Horario */}
            <div className="flex items-center gap-4 p-6 rounded-2xl bg-ink-900/60 border border-white/10 reveal">
              <span className="grid place-items-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 text-primary-400">
                <Clock className="w-6 h-6" strokeWidth={2.2} />
              </span>
              <div>
                <p className="text-ink-400 text-xs uppercase tracking-wider font-semibold">
                  Horario
                </p>
                <p className="text-white text-base font-semibold leading-tight">
                  Lun–Vie 7–15
                </p>
              </div>
            </div>

            {/* Redes sociales */}
            <div className="sm:col-span-2 p-6 rounded-2xl bg-ink-900/60 border border-white/10 reveal">
              <p className="text-ink-400 text-xs uppercase tracking-wider font-semibold mb-3">
                Síguenos
              </p>
              <div className="flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-primary-500/40 hover:bg-white/[0.08] transition-colors"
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
          </div>

          {/* Quick form */}
          <div className="lg:col-span-2 rounded-2xl bg-gradient-to-br from-ink-800 to-ink-900 border border-white/10 p-7 sm:p-8 reveal">
            <h3 className="font-display font-bold text-white text-xl mb-2">
              Solicita información
            </h3>
            <p className="text-ink-300 text-sm mb-5">
              Cuéntanos qué necesitas y te respondemos lo antes posible.
            </p>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const data = new FormData(form);
                const body = `Nombre: ${data.get('name')}\nTeléfono: ${data.get('phone') || '-'}\nEmail: ${data.get('email') || '-'}\n\nMensaje:\n${data.get('msg')}`;
                window.location.href = `mailto:ventas.automarin@gmail.com?subject=Consulta Web autogruasmarin.com&body=${encodeURIComponent(body)}`;
              }}
            >
              <div>
                <label className="block text-ink-300 text-xs font-semibold mb-1.5">
                  Nombre
                </label>
                <input
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-ink-950/60 border border-white/10 text-white text-sm placeholder-ink-500 focus:outline-none focus:border-primary-500/60 focus:ring-2 focus:ring-primary-500/20 transition"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label className="block text-ink-300 text-xs font-semibold mb-1.5">
                  Teléfono
                </label>
                <input
                  name="phone"
                  type="tel"
                  className="w-full px-4 py-3 rounded-xl bg-ink-950/60 border border-white/10 text-white text-sm placeholder-ink-500 focus:outline-none focus:border-primary-500/60 focus:ring-2 focus:ring-primary-500/20 transition"
                  placeholder="Tu teléfono"
                />
              </div>
              <div>
                <label className="block text-ink-300 text-xs font-semibold mb-1.5">
                  Correo electrónico
                </label>
                <input
                  name="email"
                  type="email"
                  className="w-full px-4 py-3 rounded-xl bg-ink-950/60 border border-white/10 text-white text-sm placeholder-ink-500 focus:outline-none focus:border-primary-500/60 focus:ring-2 focus:ring-primary-500/20 transition"
                  placeholder="tu@email.com"
                />
              </div>
              <div>
                <label className="block text-ink-300 text-xs font-semibold mb-1.5">
                  Mensaje
                </label>
                <textarea
                  name="msg"
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl bg-ink-950/60 border border-white/10 text-white text-sm placeholder-ink-500 focus:outline-none focus:border-primary-500/60 focus:ring-2 focus:ring-primary-500/20 transition resize-none"
                  placeholder="¿En qué podemos ayudarte?"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-primary-500 hover:bg-primary-400 text-white font-semibold shadow-lg shadow-primary-500/30 transition-colors"
              >
                <Mail className="w-5 h-5" strokeWidth={2.2} />
                Enviar solicitud
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
