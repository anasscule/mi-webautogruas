import { ShieldCheck, Gavel, Clock, BadgeCheck, Leaf, Award } from 'lucide-react';
import { useReveal } from '../hooks';

const credentials = [
  {
    icon: ShieldCheck,
    title: 'Centro CAT Autorizado',
    desc: 'Somos un Centro Autorizado de Tratamiento de vehículos, certificado para la gestión y descontaminación de vehículos al final de su vida útil.',
  },
  {
    icon: Gavel,
    title: 'Depósito Judicial',
    desc: 'Disponemos de la condición de depósito judicial para el almacenamiento de vehículos bajo custodia legal.',
  },
  {
    icon: Leaf,
    title: 'Productor de residuos peligrosos',
    desc: 'Gestionamos residuos peligrosos cumpliendo toda la normativa medioambiental vigente.',
  },
  {
    icon: Award,
    title: 'Metales ferrosos y no ferrosos',
    desc: 'Recogida y recuperación de metales, catalizadores y envases metálicos para su reciclaje.',
  },
];

export default function Credentials() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section
      id="autorizaciones"
      className="relative bg-ink-950 py-24 sm:py-32 overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60rem] h-40 bg-primary-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8" ref={ref}>

        {/* Title */}
        <div className="max-w-2xl mb-12 reveal">
          <h2 className="font-display font-extrabold text-white text-4xl sm:text-6xl tracking-tight">
            Autorizaciones y Certificaciones
          </h2>
          <p className="mt-4 text-ink-300 text-lg leading-relaxed">
            Trabajamos bajo las autorizaciones oficiales necesarias para ofrecer
            un servicio legal, seguro y respetuoso con el medio ambiente.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {credentials.map((c) => (
            <div
              key={c.title}
              className="group flex gap-5 p-7 rounded-2xl bg-gradient-to-br from-ink-900 to-ink-800/40 border border-white/10 hover:border-primary-500/40 transition-all reveal"
            >
              <span className="grid place-items-center w-14 h-14 rounded-2xl bg-primary-500/10 border border-primary-500/30 text-primary-400 shrink-0 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                <c.icon className="w-7 h-7" strokeWidth={2} />
              </span>
              <div>
                <h3 className="font-display font-bold text-white text-lg sm:text-xl">
                  {c.title}
                </h3>
                <p className="mt-1.5 text-ink-300 text-sm leading-relaxed">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust banner */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 py-6 rounded-2xl bg-ink-900/60 border border-white/10 reveal">
          {[
            { icon: Clock, text: 'Asistencia inmediata' },
            { icon: BadgeCheck, text: 'Servicio eficaz y profesional' },
            { icon: ShieldCheck, text: 'Centro CAT' },
            { icon: Gavel, text: 'Depósito judicial' },
          ].map((t) => (
            <div key={t.text} className="flex items-center gap-2.5 text-ink-200">
              <t.icon className="w-5 h-5 text-primary-400" strokeWidth={2.2} />
              <span className="font-semibold text-sm sm:text-base">{t.text}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
