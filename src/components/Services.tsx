import { useState } from 'react';
import {
  Truck,
  Recycle,
  Car,
  Wrench,
  CircleDot,
  Battery,
  Cable,
  Disc,
  Package,
  Check,
  Phone,
  Info,
  ChevronDown,
  Search,
  Cog,
  ArrowRight,
} from 'lucide-react';
import { useReveal } from '../hooks';
import PartsForm from './PartsForm';

const mainServices = [
  {
    icon: Truck,
    title: 'Autogruas',
    desc: 'Recogida y traslado de vehículos al desguace. Servicio profesional con cita previa, desplazamiento a domicilio y transporte seguro.',
    points: [
      'Recogida a domicilio',
      'Cita previa flexible',
      'Transporte normativo',
    ],
    featured: true,
    image: '/images/camiones-maquinaria/minifoto_autogruas.jpeg',
  },
  {
    icon: Recycle,
    title: 'Gestión de residuos',
    desc: 'Centro CAT autorizado para el reciclaje de vehículos y materiales al final de su vida útil. Descontaminación certificada.',
    points: [
      'Residuos peligrosos y no peligrosos',
      'Vehículos fuera de uso',
      'Catalizadores y envases metálicos',
    ],
    featured: false,
    image: '/images/servicios/desguace copy.png',
  },
  {
    icon: Car,
    title: 'Vehículos de ocasión y maquinaria',
    desc: 'Compraventa de coches, furgonetas, maquinaria y camiones. Stock revisado, a buen precio y con garantía.',
    points: [
      'Coches de ocasión',
      'Maquinaria y camiones',
      'Compra de vehículos usados',
    ],
    featured: false,
    image: '/images/camiones-maquinaria/minifoto_maquinaria.jpeg',
  },
];

const parts = [
  { icon: Disc, label: 'Neumáticos nuevos y de 2ª mano' },
  { icon: Battery, label: 'Baterías' },
  { icon: Cable, label: 'Cables y componentes eléctricos' },
  { icon: Wrench, label: 'Utensilios de ferretería' },
  { icon: CircleDot, label: 'Llantas' },
  { icon: Package, label: 'Todo tipo de repuestos' },
];

export default function Services() {
  const ref = useReveal<HTMLDivElement>();
  const [callOpen, setCallOpen] = useState(false);
  const [showPartsForm, setShowPartsForm] = useState(false);

  return (
    <section id="servicios" className="relative bg-ink-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8" ref={ref}>
        {/* Heading */}
        <div className="max-w-2xl mb-14 reveal">
          <span className="text-primary-400 text-xs font-bold uppercase tracking-[0.25em]">
            Nuestros servicios
          </span>
          <h2 className="mt-3 font-display font-extrabold text-white text-3xl sm:text-5xl tracking-tight">
            Soluciones integrales para tu vehículo
          </h2>
          <p className="mt-4 text-ink-300 text-lg leading-relaxed">
            Desde la recogida de tu vehículo hasta el reciclaje responsable y la
            venta de piezas y vehículos de ocasión. Todo en un mismo centro.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {mainServices.map((s) => (
            <article
              key={s.title}
              className={`group relative flex flex-col rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 reveal ${
                s.featured
                  ? 'bg-gradient-to-br from-primary-500/15 to-primary-700/5 border-primary-500/40 hover:border-primary-500/60'
                  : 'bg-ink-800/60 border-white/10 hover:border-white/20 hover:bg-ink-800'
              }`}
            >
              {/* Image header if available */}
              {s.image && (
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-ink-900/70" />
                </div>
              )}

              <div className="p-7 sm:p-8 flex flex-col flex-1">
                <div className="flex items-start gap-5">
                  <span
                    className={`grid place-items-center w-14 h-14 rounded-2xl shrink-0 transition-transform group-hover:scale-110 ${
                      s.featured
                        ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/40'
                        : 'bg-white/5 text-primary-400 border border-white/10'
                    }`}
                  >
                    <s.icon className="w-7 h-7" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-white text-xl sm:text-2xl">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-ink-300 leading-relaxed text-[15px]">
                      {s.desc}
                    </p>
                  </div>
                </div>

                {/* Features with ticks, centered and ordered */}
                <ul className="mt-5 flex flex-col items-center gap-2.5 flex-1">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-2 text-ink-200 text-sm font-medium"
                    >
                      <Check className="w-4 h-4 text-primary-400 shrink-0" strokeWidth={3} />
                      {p}
                    </li>
                  ))}
                </ul>

                {/* Per-service action buttons */}
                <div className="mt-6 flex flex-col gap-2.5">
                  {s.title === 'Autogruas' && (
                    <>
                      <a
                        href="#autogruas"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary-500/15 border border-primary-500/30 text-primary-200 hover:bg-primary-500 hover:text-white text-sm font-semibold transition-colors"
                      >
                        <Info className="w-4 h-4" strokeWidth={2.5} />
                        Más información
                      </a>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setCallOpen((v) => !v)}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-white text-sm font-semibold transition-colors"
                        >
                          <Phone className="w-4 h-4" strokeWidth={2.5} />
                          Llamar por teléfono
                          <ChevronDown className="w-4 h-4" strokeWidth={2.5} />
                        </button>
                        {callOpen && (
                          <div className="absolute bottom-full left-0 right-0 mb-2 rounded-lg bg-ink-900 border border-white/10 shadow-2xl shadow-black/40 p-1.5 z-20">
                            <a
                              href="tel:+34649870725"
                              className="flex items-center gap-2 px-3 py-2.5 rounded-md hover:bg-white/5 text-white text-sm font-semibold transition-colors"
                            >
                              <Phone className="w-4 h-4 text-orange-400" strokeWidth={2.5} />
                              +34 649 870 725
                            </a>
                            <a
                              href="tel:+34666332249"
                              className="flex items-center gap-2 px-3 py-2.5 rounded-md hover:bg-white/5 text-white text-sm font-semibold transition-colors"
                            >
                              <Phone className="w-4 h-4 text-orange-400" strokeWidth={2.5} />
                              +34 666 332 249
                            </a>
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  {s.title === 'Gestión de residuos' && (
                    <a
                      href="tel:+34649870725"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary-500/15 border border-primary-500/30 text-primary-200 hover:bg-primary-500 hover:text-white text-sm font-semibold transition-colors"
                    >
                      <Info className="w-4 h-4" strokeWidth={2.5} />
                      + Información
                    </a>
                  )}

                  {s.title === 'Vehículos de ocasión y maquinaria' && (
                    <a
                      href="#coches-ocasion"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary-500/15 border border-primary-500/30 text-primary-200 hover:bg-primary-500 hover:text-white text-sm font-semibold transition-colors"
                    >
                      <ChevronDown className="w-4 h-4" strokeWidth={2.5} />
                      Ver más
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Parts strip with recambios image */}
        <div id="piezas-repuestos" className="mt-14 rounded-2xl bg-ink-800/60 border border-white/10 overflow-hidden reveal scroll-mt-28">
          <div className="flex flex-col lg:flex-row">
            {/* Recambios image */}
            <div className="lg:w-72 h-48 lg:h-auto shrink-0 overflow-hidden">
              <img
                src="/images/neumaticos/foto_recambios copy.jpg"
                alt="Piezas y recambios"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 p-7 sm:p-9">
              <div className="flex items-center gap-3 mb-3">
                <span className="grid place-items-center w-11 h-11 rounded-xl bg-primary-500/15 text-primary-400 border border-primary-500/20">
                  <Package className="w-6 h-6" strokeWidth={2.2} />
                </span>
                <h3 className="font-display font-bold text-white text-xl sm:text-2xl">
                  Piezas y repuestos
                </h3>
              </div>
              <p className="text-ink-300 text-sm leading-relaxed mb-5 max-w-2xl">
                ¿Necesitas piezas? Tenemos lo que necesitas. Amplio stock de repuestos
                para todas las marcas, con la garantía de un centro autorizado.
                Recogida en nuestras instalaciones o envío rápido y seguro.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {parts.map((p) => (
                  <div
                    key={p.label}
                    className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-ink-900/60 border border-white/5 hover:border-primary-500/40 hover:bg-ink-900 transition-colors"
                  >
                    <p.icon className="w-5 h-5 text-primary-400 shrink-0" strokeWidth={2} />
                    <span className="text-ink-100 text-sm font-medium">{p.label}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+34677474490"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4" strokeWidth={2.5} />
                  Consultar recambios por teléfono · +34 677 474 490
                </a>
                <button
                  type="button"
                  onClick={() => setShowPartsForm((v) => !v)}
                  aria-expanded={showPartsForm}
                  aria-controls="consulta-pieza-formulario"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary-500 hover:bg-primary-400 text-white text-sm font-semibold transition-colors"
                >
                  <Search className="w-4 h-4" strokeWidth={2.5} />
                  {showPartsForm ? 'Ocultar formulario' : 'Consultar pieza'}
                </button>
              </div>
              {showPartsForm && (
                <div id="consulta-pieza-formulario" className="mt-5 animate-fade-up">
                  <PartsForm />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Specialized engine / gearbox intake, separate from general parts inquiries */}
        <div id="motores-cajas" className="mt-6 rounded-2xl bg-ink-800/60 border border-primary-500/30 p-5 sm:p-7 reveal scroll-mt-28">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div className="flex items-start gap-4">
              <span className="grid place-items-center w-12 h-12 shrink-0 rounded-xl bg-primary-500/15 text-primary-400 border border-primary-500/20">
                <Cog className="w-6 h-6" strokeWidth={2.2} />
              </span>
              <div>
                <h3 className="font-display font-bold text-white text-lg sm:text-xl">
                  Motores y cajas de cambios
                </h3>
                <p className="mt-1 text-ink-300 text-sm leading-relaxed">
                  Solicita una búsqueda especializada con los datos técnicos de tu vehículo.
                </p>
              </div>
            </div>
            <a
              href="/recambios"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary-500 hover:bg-primary-400 text-white text-sm font-semibold transition-colors shrink-0"
            >
              <Search className="w-4 h-4" strokeWidth={2.5} />
              Buscar motor o caja
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Waste types */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 reveal">
          {[
            'Vehículos final de vida útil',
            'Neumáticos fuera de uso',
            'Metales ferrosos y no ferrosos',
            'Catalizadores',
            'Residuos y envases metálicos',
            'Recogida de residuos no peligrosos',
          ].map((w) => (
            <div
              key={w}
              className="rounded-xl bg-ink-800/40 border border-white/5 px-4 py-4 text-center hover:border-primary-500/40 transition-colors"
            >
              <p className="text-ink-200 text-xs font-medium leading-snug">{w}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
