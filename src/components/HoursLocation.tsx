import { Clock, MapPin, Phone, CalendarDays } from 'lucide-react';
import { useReveal } from '../hooks';

export default function HoursLocation() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="horario" className="relative bg-ink-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Hours card */}
          <div className="rounded-3xl bg-gradient-to-br from-ink-800 to-ink-900 border border-white/10 p-8 sm:p-10 reveal">
            <div className="flex items-center gap-3 mb-6">
              <span className="grid place-items-center w-12 h-12 rounded-2xl bg-primary-500 text-white shadow-lg shadow-primary-500/30">
                <Clock className="w-6 h-6" strokeWidth={2.2} />
              </span>
              <div>
                <span className="text-primary-400 text-xs font-bold uppercase tracking-[0.25em]">
                  Horario
                </span>
                <h2 className="font-display font-extrabold text-white text-2xl sm:text-3xl">
                  Atención al cliente
                </h2>
              </div>
            </div>

            <ul className="space-y-3 mt-6">
              <li className="flex items-center justify-between gap-4 px-5 py-4 rounded-xl bg-ink-950/50 border border-primary-500/30">
                <span className="flex items-center gap-3 text-ink-100 font-medium">
                  <CalendarDays className="w-5 h-5 text-primary-400" strokeWidth={2} />
                  Lunes a Viernes
                </span>
                <span className="text-white font-semibold tabular-nums">7:00 – 15:00</span>
              </li>
              <li className="flex items-center justify-between gap-4 px-5 py-4 rounded-xl bg-ink-950/50 border border-white/5 opacity-70">
                <span className="flex items-center gap-3 text-ink-300 font-medium">
                  <CalendarDays className="w-5 h-5" strokeWidth={2} />
                  Sábado y Domingo
                </span>
                <span className="text-ink-300 font-medium">Cerrado</span>
              </li>
            </ul>

            <div className="mt-6 px-5 py-4 rounded-xl bg-gradient-to-r from-primary-500/15 to-accent-500/10 border border-primary-500/30">
              <p className="text-primary-100 text-sm font-semibold leading-relaxed text-center">
                <span className="font-extrabold text-white">Estamos a vuestra disposición</span>
                <span className="block mt-1 text-primary-200">
                  Llámanos cuando lo necesites y te atenderemos enseguida.
                </span>
              </p>
            </div>
          </div>

          {/* Location card */}
          <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-ink-800 to-ink-900 border border-white/10 reveal flex flex-col">
            <div className="p-8 sm:p-10 flex-1">
              <div className="flex items-center gap-3 mb-6">
                <span className="grid place-items-center w-12 h-12 rounded-2xl bg-accent-500 text-white shadow-lg shadow-accent-500/30">
                  <MapPin className="w-6 h-6" strokeWidth={2.2} />
                </span>
                <div>
                  <span className="text-accent-400 text-xs font-bold uppercase tracking-[0.25em]">
                    Dónde estamos
                  </span>
                  <h2 className="font-display font-extrabold text-white text-2xl sm:text-3xl">
                    Visítanos en Adra
                  </h2>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-ink-400 text-xs uppercase tracking-wider font-semibold">
                    Dirección
                  </p>
                  <p className="mt-1 text-white text-lg font-medium">
                    C. Cantera s/n
                    <br />
                    04560 Adra, Almería
                  </p>
                </div>
                <div>
                  <p className="text-ink-400 text-xs uppercase tracking-wider font-semibold">
                    Teléfono
                  </p>
                  <a
                    href="tel:+34666332249"
                    className="mt-1 inline-flex items-center gap-2 text-white text-lg font-medium hover:text-primary-400 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-primary-400" strokeWidth={2.2} />
                    +34 666 332 249
                  </a>
                  <a
                    href="tel:+34649870725"
                    className="mt-1 ml-6 inline-flex items-center gap-2 text-white text-lg font-medium hover:text-primary-400 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-primary-400" strokeWidth={2.2} />
                    +34 649 870 725
                  </a>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=C.+Cantera+Adra+Almer%C3%ADa"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-xl bg-accent-500 hover:bg-accent-400 text-white font-semibold transition-colors"
              >
                <MapPin className="w-5 h-5" strokeWidth={2.2} />
                Cómo llegar
              </a>
            </div>

            {/* Map embed */}
            <div className="relative h-64 sm:h-72 bg-ink-950 border-t border-white/10">
              <iframe
                title="Ubicación Autogruas y Desguaces Marín"
                src="https://www.google.com/maps?q=Adra,Almer%C3%ADa&output=embed"
                className="w-full h-full grayscale-[40%] contrast-110"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
