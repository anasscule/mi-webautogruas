import { Ticket, MapPin, Phone, Tractor, Sparkles, Bell } from 'lucide-react';
import { useReveal } from '../hooks';
import { useEffect, useState } from 'react';

const TARGET = new Date('2026-10-31T23:59:59');

function useCountdown() {
  const calc = () => {
    const diff = TARGET.getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / 86_400_000),
      hours: Math.floor((diff % 86_400_000) / 3_600_000),
      minutes: Math.floor((diff % 3_600_000) / 60_000),
      seconds: Math.floor((diff % 60_000) / 1_000),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

const features = [
  { label: 'Motor Kubota D722 de 3 cilindros' },
  { label: 'Potencia 15 kW – 20 CV' },
  { label: 'Refrigeración por agua' },
  { label: 'Bomba hidráulica' },
];

const phones = [
  { label: '649 87 07 25', href: 'tel:+34649870725' },
  { label: '666 33 22 49', href: 'tel:+34666332249' },
];

function CountdownUnit({ value, label }: { value: number; label: string }) {
  const formatted = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center gap-1.5 sm:gap-2">
      <div className="relative w-14 h-14 sm:w-24 sm:h-24 flex items-center justify-center rounded-xl sm:rounded-2xl bg-gradient-to-b from-[#b64ed4]/20 to-[#b64ed4]/5 border border-[#b64ed4]/40 shadow-lg shadow-[#b64ed4]/10">
        <span className="font-display font-extrabold text-xl sm:text-4xl text-white tabular-nums leading-none tracking-tight">
          {formatted}
        </span>
        <div className="absolute inset-0 rounded-xl sm:rounded-2xl ring-1 ring-inset ring-white/10" />
      </div>
      <span className="text-[9px] sm:text-xs uppercase tracking-widest text-[#b64ed4] font-bold">
        {label}
      </span>
    </div>
  );
}

export default function News() {
  const ref = useReveal<HTMLDivElement>();
  const { days, hours, minutes, seconds } = useCountdown();

  return (
    <section id="noticias" className="relative bg-ink-950 py-24 sm:py-32 overflow-hidden">
      {/* Glow accents */}
      <div className="absolute top-1/3 -left-20 w-96 h-96 bg-[#b64ed4]/15 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#b64ed4]/10 blur-3xl rounded-full" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8" ref={ref}>
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14 reveal">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#b64ed4]/15 border border-[#b64ed4]/30 text-[#b64ed4] text-xs font-bold uppercase tracking-widest mb-5">
            <Sparkles className="w-3.5 h-3.5" strokeWidth={2.5} />
            Noticias
          </span>
          <h2 className="font-display font-extrabold text-white text-4xl sm:text-6xl tracking-tight">
            Últimas novedades
          </h2>
          <p className="mt-4 text-ink-300 text-lg max-w-xl">
            Sorteos, eventos y promociones especiales para nuestros clientes.
          </p>
        </div>

        {/* News card */}
        <article className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch rounded-3xl bg-gradient-to-br from-ink-900 to-ink-800/40 border border-white/10 overflow-hidden reveal">
          {/* Image */}
          <div className="relative h-72 sm:h-[30rem] lg:h-full min-h-[24rem] bg-ink-900">
            <img
              src="/images/news/diseno_cartel_sorteo.png"
              alt="Sorteo Mini Excavadora Modelo TE15 — Reciclados Salmerón"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink-900/40" />
            {/* Price badge */}
            <div className="absolute top-5 right-5 lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#b64ed4] text-white text-sm font-bold shadow-lg shadow-[#b64ed4]/40">
              <Ticket className="w-4 h-4" strokeWidth={2.5} />
              Papeleta 5 €
            </div>
          </div>

          {/* Content */}
          <div className="p-7 sm:p-10 flex flex-col justify-center">
            <span className="inline-flex items-center gap-2 text-[#b64ed4] text-sm font-bold uppercase tracking-wider mb-3">
              <Tractor className="w-4 h-4" strokeWidth={2.5} />
              ¡Gran sorteo!
            </span>
            <h3 className="font-display font-extrabold text-white text-3xl sm:text-4xl tracking-tight leading-tight">
              ¡Sorteamos una <span className="text-[#b64ed4]">Mini Excavadora</span>!
            </h3>
            <p className="mt-4 text-ink-300 leading-relaxed">
              En <strong className="text-white">Reciclados Salmerón</strong> queremos
              agradecer la confianza de nuestros clientes con un gran sorteo.
              Participa por solo <span className="text-[#b64ed4] font-bold">5 €</span> y
              podrás llevarte una <strong className="text-white">Mini Excavadora Modelo TE15</strong>,
              equipada con:
            </p>

            <ul className="mt-5 space-y-2.5">
              {features.map((f) => (
                <li key={f.label} className="flex items-start gap-3 text-ink-200">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#b64ed4] shrink-0" />
                  <span className="text-sm sm:text-base">{f.label}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-ink-300 text-sm leading-relaxed">
              Ideal para trabajos de excavación, movimiento de tierras y demoliciones
              en espacios reducidos.
            </p>

            {/* Event location */}
            <div className="mt-6 flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
              <MapPin className="w-5 h-5 text-[#b64ed4] shrink-0 mt-0.5" strokeWidth={2.2} />
              <p className="text-ink-200 text-sm leading-relaxed">
                El sorteo se celebrará durante la <strong className="text-white">ExpoBerja Alpujarra 2026</strong>,
                en el Centro de Usos Múltiples (CUM) de Berja.
              </p>
            </div>

            {/* Contact */}
            <div className="mt-6">
              <p className="text-ink-400 text-xs uppercase tracking-widest font-semibold mb-3">
                Más información
              </p>
              <div className="flex flex-wrap gap-3">
                {phones.map((p) => (
                  <a
                    key={p.href}
                    href={p.href}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#b64ed4]/15 border border-[#b64ed4]/30 text-[#b64ed4] hover:bg-[#b64ed4] hover:text-white text-sm font-bold transition-colors"
                  >
                    <Phone className="w-4 h-4" strokeWidth={2.5} />
                    {p.label}
                  </a>
                ))}
              </div>
            </div>

            <p className="mt-6 text-center text-ink-300 text-sm italic">
              ¡No dejes pasar esta oportunidad y participa! Mucha suerte a todos.
            </p>
          </div>
        </article>

        {/* Countdown */}
        <div className="mt-10 reveal">
          <div className="relative rounded-3xl overflow-hidden border border-[#b64ed4]/30 bg-gradient-to-br from-ink-900 via-[#b64ed4]/5 to-ink-900 p-5 sm:p-12 text-center">
            {/* top glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-1 rounded-full bg-gradient-to-r from-transparent via-[#b64ed4] to-transparent" />

            <p className="text-[#b64ed4] text-xs font-bold uppercase tracking-[0.2em] mb-2">
              Cuenta atrás
            </p>
            <h4 className="font-display font-extrabold text-white text-2xl sm:text-3xl mb-1">
              ¡Te esperamos en ExpoBerja!
            </h4>
            <p className="text-ink-400 text-sm mb-8">
              El sorteo se celebra el <strong className="text-white">31 de octubre de 2026</strong>
            </p>

            <div className="grid grid-cols-4 gap-1.5 sm:gap-6 sm:flex sm:items-center sm:justify-center">
              <CountdownUnit value={days} label="Días" />
              <span className="hidden sm:block text-[#b64ed4] font-extrabold text-3xl sm:text-4xl mb-6 select-none">:</span>
              <CountdownUnit value={hours} label="Horas" />
              <span className="hidden sm:block text-[#b64ed4] font-extrabold text-3xl sm:text-4xl mb-6 select-none">:</span>
              <CountdownUnit value={minutes} label="Minutos" />
              <span className="hidden sm:block text-[#b64ed4] font-extrabold text-3xl sm:text-4xl mb-6 select-none">:</span>
              <CountdownUnit value={seconds} label="Segundos" />
            </div>

            {/* bottom glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-1 rounded-full bg-gradient-to-r from-transparent via-[#b64ed4] to-transparent" />
          </div>
        </div>

        {/* Coming soon */}
        <div className="mt-10 reveal">
          <div className="relative flex flex-col sm:flex-row items-center gap-5 rounded-2xl border border-dashed border-[#b64ed4]/30 bg-[#b64ed4]/5 px-8 py-7 text-center sm:text-left">
            <span className="flex-shrink-0 grid place-items-center w-14 h-14 rounded-2xl bg-[#b64ed4]/15 border border-[#b64ed4]/30">
              <Bell className="w-6 h-6 text-[#b64ed4]" strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-white font-bold text-lg">Más noticias próximamente</p>
              <p className="text-ink-400 text-sm mt-1">
                Estamos preparando nuevas promociones y eventos para nuestros clientes.
                Mantente al tanto de todas las novedades de Reciclados Salmerón.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
