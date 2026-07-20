import { useState } from 'react';
import { Wrench, CheckCircle2, Loader2, Search } from 'lucide-react';

const WHATSAPP_NUMBER = '34677474490';

type FormState = {
  nombre: string;
  apellidos: string;
  telefono: string;
  email: string;
  marca: string;
  modelo: string;
  matricula: string;
  anio: string;
  tipoPieza: string;
  referencia: string;
  descripcion: string;
};

const initial: FormState = {
  nombre: '',
  apellidos: '',
  telefono: '',
  email: '',
  marca: '',
  modelo: '',
  matricula: '',
  anio: '',
  tipoPieza: '',
  referencia: '',
  descripcion: '',
};

const inputClass =
  'w-full px-3.5 py-2.5 rounded-lg bg-ink-900/80 border border-white/10 text-white text-sm placeholder:text-ink-500 focus:outline-none focus:border-primary-500/60 focus:ring-2 focus:ring-primary-500/20 transition-all';
const labelClass = 'block text-ink-200 text-xs font-semibold mb-1.5';
const requiredClass = 'text-primary-400';
const sectionTitleClass =
  'flex items-center gap-2 text-primary-400 font-display font-bold text-base mt-5 mb-3 first:mt-0';

export default function PartsForm() {
  const [data, setData] = useState<FormState>(initial);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const update = (k: keyof FormState, v: string) => setData((d) => ({ ...d, [k]: v }));

  const valid =
    data.nombre.trim() &&
    data.apellidos.trim() &&
    data.telefono.trim() &&
    data.marca.trim() &&
    data.modelo.trim() &&
    data.tipoPieza.trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid || sending) return;
    setSending(true);

    const msg =
      '🔧 *Consulta de piezas*\n\n' +
      '¿Buscas una pieza para tu vehículo?\n' +
      'Rellena el siguiente formulario y comprobaremos la disponibilidad.\n\n' +
      '👤 *Datos de contacto*\n' +
      `Nombre: ${data.nombre}\n` +
      `Apellidos: ${data.apellidos}\n` +
      `Teléfono: ${data.telefono}\n` +
      (data.email ? `Correo: ${data.email}\n` : '') +
      '\n🚗 *Datos del vehículo*\n' +
      `Marca: ${data.marca}\n` +
      `Modelo: ${data.modelo}\n` +
      (data.matricula ? `Matrícula: ${data.matricula}\n` : '') +
      (data.anio ? `Año: ${data.anio}\n` : '') +
      '\n🔩 *Datos de la pieza*\n' +
      `Tipo de pieza: ${data.tipoPieza}\n` +
      (data.referencia ? `Referencia: ${data.referencia}\n` : '') +
      (data.descripcion ? `Descripción: ${data.descripcion}\n` : '') +
      '\n🔍 Consultar disponibilidad';

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 600);
  };

  const reset = () => {
    setData(initial);
    setSent(false);
  };

  if (sent) {
    return (
      <div className="rounded-2xl bg-ink-900/80 border border-primary-500/30 p-8 text-center animate-fade-up">
        <div className="grid place-items-center w-16 h-16 mx-auto rounded-2xl bg-primary-500/15 border border-primary-500/30 mb-4">
          <CheckCircle2 className="w-9 h-9 text-primary-400" strokeWidth={2.2} />
        </div>
        <h4 className="font-display font-bold text-white text-xl mb-2">
          Solicitud enviada correctamente
        </h4>
        <p className="text-ink-300 text-sm leading-relaxed max-w-md mx-auto">
          Hemos recibido tu solicitud correctamente. Revisaremos la disponibilidad de la
          pieza y nos pondremos en contacto contigo lo antes posible.
        </p>
        <button
          onClick={reset}
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white text-sm font-semibold transition-colors"
        >
          Enviar otra consulta
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-ink-900/80 border border-white/10 p-6 sm:p-8 space-y-1"
    >
      <h4 className="font-display font-extrabold text-white text-xl sm:text-2xl mb-2 flex items-center gap-2">
        <Wrench className="w-6 h-6 text-primary-400" strokeWidth={2.2} />
        Consulta de piezas
      </h4>
      <p className="text-ink-300 text-sm leading-relaxed mb-4">
        ¿Buscas una pieza para tu vehículo? Rellena el siguiente formulario y
        comprobaremos la disponibilidad. Nos pondremos en contacto contigo lo antes posible.
      </p>

      {/* Contacto */}
      <div className={sectionTitleClass}>👤 Datos de contacto</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Nombre <span className={requiredClass}>*</span></label>
          <input className={inputClass} value={data.nombre} onChange={(e) => update('nombre', e.target.value)} required />
        </div>
        <div>
          <label className={labelClass}>Apellidos <span className={requiredClass}>*</span></label>
          <input className={inputClass} value={data.apellidos} onChange={(e) => update('apellidos', e.target.value)} required />
        </div>
        <div>
          <label className={labelClass}>Teléfono <span className={requiredClass}>*</span></label>
          <input type="tel" className={inputClass} value={data.telefono} onChange={(e) => update('telefono', e.target.value)} required />
        </div>
        <div>
          <label className={labelClass}>Correo electrónico (opcional)</label>
          <input type="email" className={inputClass} value={data.email} onChange={(e) => update('email', e.target.value)} />
        </div>
      </div>

      {/* Vehículo */}
      <div className={sectionTitleClass}>🚗 Datos del vehículo</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Marca <span className={requiredClass}>*</span></label>
          <input className={inputClass} value={data.marca} onChange={(e) => update('marca', e.target.value)} required />
        </div>
        <div>
          <label className={labelClass}>Modelo <span className={requiredClass}>*</span></label>
          <input className={inputClass} value={data.modelo} onChange={(e) => update('modelo', e.target.value)} required />
        </div>
        <div>
          <label className={labelClass}>Matrícula</label>
          <input className={inputClass} value={data.matricula} onChange={(e) => update('matricula', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Año (opcional)</label>
          <input type="number" min="1900" max="2099" className={inputClass} value={data.anio} onChange={(e) => update('anio', e.target.value)} />
        </div>
      </div>

      {/* Pieza */}
      <div className={sectionTitleClass}>🔩 Datos de la pieza</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className={labelClass}>Tipo de pieza <span className={requiredClass}>*</span></label>
          <input
            className={inputClass}
            placeholder="Ej.: Faro, Paragolpes, Motor, Caja de cambios, Retrovisor..."
            value={data.tipoPieza}
            onChange={(e) => update('tipoPieza', e.target.value)}
            required
          />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass}>Referencia de la pieza (si la conoces)</label>
          <input className={inputClass} value={data.referencia} onChange={(e) => update('referencia', e.target.value)} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass}>Descripción o información adicional (opcional)</label>
          <textarea
            className={inputClass + ' min-h-[80px] resize-y'}
            value={data.descripcion}
            onChange={(e) => update('descripcion', e.target.value)}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={!valid || sending}
        className="mt-6 w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-primary-500 hover:bg-primary-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold shadow-lg shadow-primary-500/30 transition-all"
      >
        {sending ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" strokeWidth={2.5} />
            Enviando...
          </>
        ) : (
          <>
            <Search className="w-5 h-5" strokeWidth={2.5} />
            Consultar disponibilidad
          </>
        )}
      </button>
    </form>
  );
}
