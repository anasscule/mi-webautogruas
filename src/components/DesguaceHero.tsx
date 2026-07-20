import {
  Recycle,
  Wrench,
  ClipboardList,
  Car,
  Package,
  Truck,
  Phone,
  ChevronRight,
  Check,
  ShieldCheck,
} from 'lucide-react';

const features = [
  {
    icon: Wrench,
    title: 'Técnicos expertos',
    points: [
      'Descontaminación minuciosa y certificada',
      'Herramientas profesionales especializadas',
      'Personal cualificado y con experiencia',
      'Cumplimiento de normativa medioambiental',
    ],
  },
  {
    icon: Recycle,
    title: 'Mantenimiento integral',
    points: [
      'Retirada de neumáticos fuera de uso',
      'Reciclado de líquidos contaminantes',
      'Gestión de residuos peligrosos y no peligrosos',
      'Post-venta completa y sin complicaciones',
    ],
  },
  {
    icon: ClipboardList,
    title: 'Bajas y tasaciones',
    points: [
      'Tramitación de baja definitiva ante la DGT',
      'Emisión del Certificado de Destrucción',
      'Toda la burocracia, sin que te preocupes',
      'Tasación previa del vehículo sin compromiso',
    ],
    cta: { label: 'Consultar información', href: 'tel:+34649870725', icon: Phone },
  },
  {
    icon: Car,
    title: 'Coches de ocasión y maquinaria',
    points: [
      'Compraventa de vehículos revisados',
      'Venta de maquinaria y camiones',
      'Stock variado a buen precio',
      'Trato directo, sin intermediarios',
    ],
    cta: { label: 'Ver vehículos', href: '#coches-ocasion', icon: ChevronRight },
  },
  {
    icon: Package,
    title: 'Piezas y recambios',
    points: [
      'Todo tipo de repuestos y accesorios',
      'Neumáticos nuevos y de segunda mano',
      'Baterías, llantas y ferretería',
      'Pedido online o recogida en tienda',
    ],
    cta: { label: 'Ver piezas y repuestos', href: '#piezas-repuestos', icon: ChevronRight },
  },
  {
    icon: Truck,
    title: 'Servicio de autogruas',
    points: [
      'Recogida en el lugar que nos indiques',
      'Sin necesidad de mover el vehículo',
      'Tramitación sencilla y sin complicaciones',
      'Transporte seguro hasta nuestras instalaciones',
      'Presupuesto sin compromiso',
    ],
    cta: { label: 'Más información', href: '#autogruas', icon: ChevronRight },
  },
];

export default function DesguaceHero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-ink-950"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/servicios/desguace copy.png"
          alt="Servicio de desguace"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ink-950 via-ink-950/92 to-ink-900/80" />
        <div className="absolute inset-0 hero-grid opacity-25" />
      </div>

      {/* Glow */}
      <div className="absolute -top-40 -left-40 w-[36rem] h-[36rem] rounded-full bg-primary-500/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[32rem] h-[32rem] rounded-full bg-accent-600/15 blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 pt-32 pb-20 w-full">

        {/* Hero headline */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/30 text-primary-300 text-xs font-semibold tracking-wide mb-6 animate-fade-up">
            <Recycle className="w-3.5 h-3.5" strokeWidth={2.5} />
            Centro CAT autorizado · Adra, Almería
          </div>
          <h1
            className="font-display font-extrabold text-white text-4xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight animate-fade-up"
            style={{ animationDelay: '0.08s' }}
          >
            Servicio de desguace
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
              Tu mejor amigo de los coches
            </span>
          </h1>
          <p
            className="mt-6 text-lg sm:text-xl text-ink-200 leading-relaxed animate-fade-up"
            style={{ animationDelay: '0.16s' }}
          >
            Confíe en nosotros para el mejor trato de su vehículo.
          </p>
        </div>

        {/* Two hero images */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16 animate-fade-up"
          style={{ animationDelay: '0.2s' }}
        >
          <div className="relative h-[24rem] sm:h-[32rem] overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <img
              src="/images/servicios/foto_servicio_desguace_principal.jpeg"
              alt="Vista aérea del desguace Autogruas y Desguaces Marín"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/50 to-transparent" />
          </div>
          <div className="relative h-[24rem] sm:h-[32rem] overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <img
              src="/images/servicios/torillo.jpeg"
              alt="Interior del desguace con vehículos apilados"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/50 to-transparent" />
          </div>
        </div>

        {/* Desguace intro block */}
        <div
          className="max-w-4xl mx-auto mb-16 rounded-2xl bg-primary-500/8 border border-primary-500/25 p-7 sm:p-10 animate-fade-up"
          style={{ animationDelay: '0.2s' }}
        >
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <span className="grid place-items-center w-14 h-14 rounded-2xl bg-primary-500/20 border border-primary-500/30 text-primary-400 shrink-0">
              <Recycle className="w-7 h-7" strokeWidth={2.2} />
            </span>
            <div>
              <h2 className="font-display font-bold text-white text-2xl sm:text-3xl mb-3">
                ¿Qué hacemos con tu vehículo?
              </h2>
              <p className="text-ink-200 leading-relaxed text-base sm:text-lg mb-5">
                En Autogruas y Desguaces Marín nos especializamos en la retirada, 
                descontaminación y reciclaje responsable de vehículos al final de su 
                vida útil. Somos un centro CAT autorizado que garantiza que cada vehículo 
                se trata cumpliendo la normativa medioambiental vigente.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  'Recogida del vehículo a domicilio',
                  'Descontaminación certificada',
                  'Gestión de la baja ante la DGT',
                  'Certificado de Destrucción oficial',
                  'Aprovechamiento y reciclaje de piezas',
                  'Tramitación sin burocracia para el cliente',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-primary-400 shrink-0" strokeWidth={3} />
                    <span className="text-ink-200 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Feature cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-up"
          style={{ animationDelay: '0.28s' }}
        >
          {features.map((f) => (
            <div
              key={f.title}
              className="flex flex-col p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-primary-500/40 hover:bg-white/[0.07] transition-all hover:-translate-y-1"
            >
              <span className="grid place-items-center w-12 h-12 rounded-xl bg-primary-500/15 text-primary-400 border border-primary-500/20 mb-4">
                <f.icon className="w-6 h-6" strokeWidth={2.2} />
              </span>
              <h3 className="font-display font-bold text-white text-lg mb-3">
                {f.title}
              </h3>
              <ul className="space-y-2 flex-1">
                {f.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-ink-300 text-sm leading-snug">
                    <Check className="w-3.5 h-3.5 text-primary-400 mt-0.5 shrink-0" strokeWidth={3} />
                    {p}
                  </li>
                ))}
              </ul>
              {f.cta && (
                <a
                  href={f.cta.href}
                  className="mt-5 inline-flex items-center gap-2 self-start px-4 py-2.5 rounded-lg bg-primary-500/15 border border-primary-500/30 text-primary-200 hover:bg-primary-500 hover:text-white text-sm font-semibold transition-colors"
                >
                  <f.cta.icon className="w-4 h-4" strokeWidth={2.5} />
                  {f.cta.label}
                </a>
              )}
            </div>
          ))}
        </div>

        {/* CTA recambios */}
        <div
          className="mt-14 flex flex-col items-center gap-4 animate-fade-up"
          style={{ animationDelay: '0.36s' }}
        >
          <a
            href="tel:+34677474490"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-primary-500 hover:bg-primary-400 text-white font-semibold shadow-xl shadow-primary-500/30 hover:shadow-primary-500/50 hover:-translate-y-0.5 transition-all"
          >
            <Phone className="w-5 h-5" strokeWidth={2.5} />
            Consultar recambios
          </a>
          <p className="text-ink-400 text-sm">
            Pedido online con envío rápido y seguro, o recogida en nuestras instalaciones.
          </p>
          <div className="inline-flex items-center gap-2 text-ink-500 text-xs mt-1">
            <ShieldCheck className="w-4 h-4 text-primary-400" strokeWidth={2.2} />
            Centro CAT autorizado · Descontaminación profesional
          </div>
        </div>
      </div>
    </section>
  );
}
