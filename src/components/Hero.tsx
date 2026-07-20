import { Phone, Clock, MapPin, ChevronDown, ShieldCheck, Check } from 'lucide-react';

const servicePoints = [
  'Recogida de vehículos: coches, furgonetas y otros vehículos',
  'Desplazamiento a domicilio, taller, garaje o vía autorizada',
  'Servicio con cita previa, adaptado a tu horario',
  'Gestión documental y asesoramiento para la baja',
  'Traslado seguro cumpliendo la normativa vigente',
  'Valoración del vehículo antes de la retirada',
  'Personal cualificado y vehículos adaptados',
];

export default function Hero() {
  return (
    <section
      id="autogruas"
      className="relative min-h-screen flex items-center overflow-hidden bg-ink-950"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/image.png"
          alt="Grúa Autogruas y Desguaces Marín"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ink-950 via-ink-950/88 to-ink-900/75" />
        <div className="absolute inset-0 hero-grid opacity-35" />
      </div>

      {/* Glow */}
      <div className="absolute -top-40 -right-40 w-[36rem] h-[36rem] rounded-full bg-orange-500/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[32rem] h-[32rem] rounded-full bg-accent-600/15 blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <div className="max-w-3xl">
            {/* Logo */}
            <div className="mb-8 animate-fade-up flex justify-center">
              <img
                src="/images/logo/sin_fondo.png"
                alt="Autogruas y Desguaces Marín"
                className="w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)] rounded-2xl overflow-hidden bg-white/5"
              />
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold tracking-wide mb-6 animate-fade-up" style={{ animationDelay: '0.06s' }}>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-orange-400 animate-pulse-ring" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-400" />
              </span>
              Asistencia rápida e inmediata
            </div>

            <h1
              className="font-display font-extrabold text-white text-4xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight animate-fade-up"
              style={{ animationDelay: '0.12s' }}
            >
              Servicio de autogruas
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                recogida y traslado de vehículos
              </span>
            </h1>

            <p
              className="mt-6 text-lg text-ink-200 leading-relaxed max-w-2xl animate-fade-up"
              style={{ animationDelay: '0.2s' }}
            >
              Recogemos tu vehículo donde se encuentre y lo trasladamos 
              de forma segura hasta nuestras instalaciones. Servicio profesional, 
              rápido y sin complicaciones.
            </p>

            {/* Service points */}
            <ul
              className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 max-w-2xl animate-fade-up"
              style={{ animationDelay: '0.28s' }}
            >
              {servicePoints.map((p) => (
                <li key={p} className="flex items-start gap-2 text-ink-200 text-sm leading-snug">
                  <Check className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" strokeWidth={3} />
                  {p}
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div
              className="mt-9 flex flex-col sm:flex-row gap-3.5 animate-fade-up"
              style={{ animationDelay: '0.36s' }}
            >
              <a
                href="https://wa.me/34649870725?text=👋%20¡Hola!%20Gracias%20por%20contactar%20con%20Autogruas%20Marín.%0A🚛%20¿Necesitas%20solicitar%20la%20recogida%20de%20un%20vehículo%20con%20grúa?%0APara%20agilizar%20el%20servicio%2C%20por%20favor%20rellena%20este%20formulario%20y%20envíanoslo%3A%0A👤%20Nombre%20y%20apellidos%3A%0A📞%20Teléfono%20de%20contacto%3A%0A📍%20Dirección%20o%20ubicación%20de%20recogida%3A%0A🚗%20Marca%20y%20modelo%20del%20vehículo%3A%0A🎨%20Color%3A%0A🔑%20¿Tiene%20llaves?%20Sí%20%2F%20No%0A📄%20¿Dispone%20de%20documentación?%20Sí%20%2F%20No%0A📸%20Si%20es%20posible%2C%20envíanos%20una%20foto%20del%20vehículo.%0A💬%20Una%20vez%20recibamos%20la%20información%2C%20te%20responderemos%20lo%20antes%20posible%20para%20organizar%20la%20recogida.%0A¡Gracias%20por%20confiar%20en%20Autogruas%20Marín!%20🚛"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5a] text-white font-semibold shadow-xl shadow-[#25D366]/30 hover:shadow-[#25D366]/50 hover:-translate-y-0.5 transition-all"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Solicitar recogida
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold backdrop-blur-sm hover:-translate-y-0.5 transition-all"
              >
                Ver servicios
                <ChevronDown className="w-5 h-5" strokeWidth={2.5} />
              </a>
            </div>

            {/* Quick badges */}
            <div
              className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl animate-fade-up"
              style={{ animationDelay: '0.44s' }}
            >
              {[
                { icon: Clock, title: 'Cita previa', sub: 'Horario flexible' },
                { icon: ShieldCheck, title: 'Centro CAT', sub: 'Autorizado y depósito judicial' },
                { icon: MapPin, title: 'Adra, Almería', sub: 'C. Cantera s/n' },
              ].map((b) => (
                <div
                  key={b.title}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm"
                >
                  <b.icon className="w-5 h-5 text-orange-400 shrink-0" strokeWidth={2.2} />
                  <div className="min-w-0">
                    <p className="text-white text-sm font-semibold leading-tight">{b.title}</p>
                    <p className="text-ink-300 text-xs leading-tight mt-0.5">{b.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: hero image */}
          <div className="hidden lg:block animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-orange-500/20 to-accent-500/10 blur-2xl rounded-3xl" />
              <img
                src="/images/image.png"
                alt="Grúa Autogruas y Desguaces Marín"
                className="relative w-full h-[28rem] object-cover rounded-3xl border border-white/10 shadow-2xl rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1.5 text-ink-400">
        <span className="text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  );
}
