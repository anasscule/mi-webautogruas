import { Phone, Clock, MapPin, ChevronDown, ShieldCheck, Check, Truck } from 'lucide-react';
import { useState } from 'react';
import PickupForm from './PickupForm';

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
  const [showForm, setShowForm] = useState(false);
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
              <button
                type="button"
                onClick={() => setShowForm((v) => !v)}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-semibold shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-0.5 transition-all"
              >
                <Truck className="w-5 h-5" strokeWidth={2.5} />
                {showForm ? 'Ocultar formulario' : 'Solicitar recogida'}
              </button>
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

        {/* Pickup form */}
        {showForm && (
          <div className="mt-10 max-w-3xl animate-fade-up">
            <PickupForm />
          </div>
        )}
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1.5 text-ink-400">
        <span className="text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  );
}
