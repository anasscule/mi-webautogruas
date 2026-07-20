import { Phone, BadgeCheck, Tag, Wrench, ShieldCheck, Gauge, Truck } from 'lucide-react';
import { useReveal } from '../hooks';

type Vehicle = {
  name: string;
  image: string;
  desc: string;
  badges: { icon: typeof BadgeCheck; label: string; tone: 'primary' | 'accent' | 'neutral' }[];
  cta: string;
};

const vehicles: Vehicle[] = [
  {
    name: 'Volkswagen Scirocco',
    image: '/images/coches-ocasion/scirocco copy.jpeg',
    desc: 'Deportivo compacto con estilo único. Excelente estado, revisado y listo para circular.',
    badges: [
      { icon: Gauge, label: '2014', tone: 'primary' },
      { icon: Tag, label: '¡Oferta!', tone: 'accent' },
      { icon: BadgeCheck, label: '1 año de garantía', tone: 'neutral' },
    ],
    cta: 'Más información',
  },
  {
    name: 'Peugeot',
    image: '/images/coches-ocasion/peugeot copy.jpeg',
    desc: 'Berlina compacta, fiable y económica. Mantenimiento al día, ideal para el día a día.',
    badges: [
      { icon: Gauge, label: '2016', tone: 'primary' },
      { icon: Tag, label: '¡Oferta!', tone: 'accent' },
      { icon: BadgeCheck, label: '1 año de garantía', tone: 'neutral' },
    ],
    cta: 'Más información',
  },
  {
    name: 'Citroën',
    image: '/images/coches-ocasion/citroen copy.jpeg',
    desc: 'Espacioso y confortable. Perfecto para familias, con todas las revisiones al corriente.',
    badges: [
      { icon: Gauge, label: '2015', tone: 'primary' },
      { icon: Tag, label: '¡Oferta!', tone: 'accent' },
      { icon: BadgeCheck, label: '1 año de garantía', tone: 'neutral' },
    ],
    cta: 'Más información',
  },
  {
    name: 'Camión grúa',
    image: '/images/camiones-maquinaria/camion_1.jpeg',
    desc: 'Camión grúa de plataforma lista para el trabajo. Revisado, con ITV vigente y todos los papeles al día.',
    badges: [
      { icon: ShieldCheck, label: 'Revisado', tone: 'primary' },
      { icon: BadgeCheck, label: 'ITV vigente', tone: 'neutral' },
      { icon: Truck, label: 'Listo para circular', tone: 'accent' },
    ],
    cta: 'Más información',
  },
  {
    name: 'Bulldozer',
    image: '/images/camiones-maquinaria/camion_2.jpeg',
    desc: 'Bulldozer robusto ideal para movimiento de tierras y trabajos de construcción. Buenas condiciones.',
    badges: [
      { icon: ShieldCheck, label: 'Revisado', tone: 'primary' },
      { icon: BadgeCheck, label: 'Buenas condiciones', tone: 'neutral' },
      { icon: Wrench, label: 'Mantenimiento al día', tone: 'accent' },
    ],
    cta: 'Más información',
  },
  {
    name: 'Mini Excavadora',
    image: '/images/camiones-maquinaria/maquinaria1.jpeg',
    desc: 'Mini Excavadora en perfecto estado. Ideal para obras y trabajos en espacios reducidos. Documentación en regla.',
    badges: [
      { icon: ShieldCheck, label: 'Revisada', tone: 'primary' },
      { icon: BadgeCheck, label: 'Perfecto estado', tone: 'neutral' },
      { icon: Wrench, label: 'Documentación en regla', tone: 'accent' },
    ],
    cta: 'Más información',
  },
];

function VehicleCard({ v }: { v: Vehicle }) {
  return (
    <article className="group rounded-2xl overflow-hidden bg-ink-800/60 border border-white/10 hover:border-primary-500/40 hover:-translate-y-1 transition-all duration-300 reveal">
      <div className="relative h-52 overflow-hidden">
        <img
          src={v.image}
          alt={v.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 to-transparent" />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-primary-500 text-white text-xs font-bold shadow-lg">
          {v.name}
        </span>
      </div>

      <div className="p-6">
        <h3 className="font-display font-bold text-white text-xl">{v.name}</h3>
        <p className="mt-2 text-ink-300 text-sm leading-relaxed">{v.desc}</p>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          {v.badges.map((b) => (
            <span
              key={b.label}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-semibold ${
                b.tone === 'primary'
                  ? 'bg-primary-500/15 border border-primary-500/30 text-primary-200'
                  : b.tone === 'accent'
                  ? 'bg-orange-500/15 border border-orange-500/30 text-orange-200'
                  : 'bg-white/5 border border-white/10 text-ink-200'
              }`}
            >
              <b.icon className="w-3.5 h-3.5" strokeWidth={2.5} />
              {b.label}
            </span>
          ))}
        </div>

        <a
          href="tel:+34666332249"
          className="mt-5 inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-primary-500 hover:bg-primary-400 text-white font-semibold transition-colors"
        >
          <Phone className="w-4 h-4" strokeWidth={2.5} />
          {v.cta}
        </a>
      </div>
    </article>
  );
}

export default function UsedCars() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="coches-ocasion" className="relative bg-ink-950 py-24 sm:py-32">
      <div className="absolute top-0 right-0 w-[30rem] h-[30rem] rounded-full bg-primary-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8" ref={ref}>
        <div className="max-w-2xl mb-14 reveal">
          <span className="text-primary-400 text-xs font-bold uppercase tracking-[0.25em]">
            Vehículos de ocasión
          </span>
          <h2 className="mt-3 font-display font-extrabold text-white text-3xl sm:text-5xl tracking-tight">
            Coches, camiones y maquinaria de ocasión
          </h2>
          <p className="mt-4 text-ink-300 text-lg leading-relaxed">
            Amplio stock de coches, camiones y maquinaria revisados y con garantía.
            Llámanos para más información o para concertar una visita.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((v) => (
            <VehicleCard key={v.name} v={v} />
          ))}
        </div>
      </div>
    </section>
  );
}
