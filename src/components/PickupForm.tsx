import { useState } from 'react';
import { Truck, CheckCircle2, Loader2 } from 'lucide-react';

const WHATSAPP_NUMBER = '34649870724';

type FormState = {
  nombre: string;
  apellidos: string;
  telefono: string;
  email: string;
  direccion: string;
  cp: string;
  municipio: string;
  provincia: string;
  direccionEntrega: string;
  cpEntrega: string;
  municipioEntrega: string;
  provinciaEntrega: string;
  marcaModelo: string;
  matricula: string;
  color: string;
  llaves: string;
  documentacion: string;
  arranca: string;
  notas: string;
};

const initial: FormState = {
  nombre: '',
  apellidos: '',
  telefono: '',
  email: '',
  direccion: '',
  cp: '',
  municipio: '',
  provincia: '',
  direccionEntrega: '',
  cpEntrega: '',
  municipioEntrega: '',
  provinciaEntrega: '',
  marcaModelo: '',
  matricula: '',
  color: '',
  llaves: '',
  documentacion: '',
  arranca: '',
  notas: '',
};

const inputClass =
  'w-full px-3.5 py-2.5 rounded-lg bg-ink-900/80 border border-white/10 text-white text-sm placeholder:text-ink-500 focus:outline-none focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/20 transition-all';
const labelClass = 'block text-ink-200 text-xs font-semibold mb-1.5';
const requiredClass = 'text-orange-400';
const sectionTitleClass =
  'flex items-center gap-2 text-orange-400 font-display font-bold text-base mt-5 mb-3 first:mt-0';
const radioClass = (selected: boolean) =>
  `flex-1 px-3 py-2.5 rounded-lg border text-sm font-semibold cursor-pointer transition-all text-center ${
    selected
      ? 'bg-orange-500 border-orange-500 text-white'
      : 'bg-ink-900/60 border-white/10 text-ink-200 hover:border-white/25'
  }`;

export default function PickupForm() {
  const [data, setData] = useState<FormState>(initial);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const update = (k: keyof FormState, v: string) => setData((d) => ({ ...d, [k]: v }));

  const valid =
    data.nombre.trim() &&
    data.apellidos.trim() &&
    data.telefono.trim() &&
    data.direccion.trim() &&
    data.marcaModelo.trim() &&
    data.color.trim() &&
    data.llaves &&
    data.documentacion;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid || sending) return;
    setSending(true);

    const msg =
      '🚛 *Solicitud de recogida de vehículo con grúa*\n\n' +
      '👤 *Datos de contacto*\n' +
      `Nombre: ${data.nombre}\n` +
      `Apellidos: ${data.apellidos}\n` +
      `Teléfono: ${data.telefono}\n` +
      (data.email ? `Correo: ${data.email}\n` : '') +
      '\n📍 *Lugar de recogida*\n' +
      `Dirección: ${data.direccion}\n` +
      (data.cp ? `Código postal: ${data.cp}\n` : '') +
      (data.municipio ? `Municipio: ${data.municipio}\n` : '') +
      (data.provincia ? `Provincia: ${data.provincia}\n` : '') +
      (data.direccionEntrega || data.cpEntrega || data.municipioEntrega || data.provinciaEntrega
        ? '\n🏁 *Lugar de entrega (porte)*\n' +
          (data.direccionEntrega ? `Dirección: ${data.direccionEntrega}\n` : '') +
          (data.cpEntrega ? `Código postal: ${data.cpEntrega}\n` : '') +
          (data.municipioEntrega ? `Municipio: ${data.municipioEntrega}\n` : '') +
          (data.provinciaEntrega ? `Provincia: ${data.provinciaEntrega}\n` : '')
        : '') +
      '\n🚗 *Datos del vehículo*\n' +
      `Marca y modelo: ${data.marcaModelo}\n` +
      (data.matricula ? `Matrícula: ${data.matricula}\n` : '') +
      `Color: ${data.color}\n` +
      '\nℹ️ *Estado del vehículo*\n' +
      `¿Tiene llaves?: ${data.llaves}\n` +
      `¿Documentación?: ${data.documentacion}\n` +
      (data.arranca ? `¿Arranca?: ${data.arranca}\n` : '') +
      (data.notas ? `\n📝 *Notas*: ${data.notas}\n` : '') +
      '\n🚛 Solicitar recogida';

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
      <div className="rounded-2xl bg-ink-900/80 border border-orange-500/30 p-8 text-center animate-fade-up">
        <div className="grid place-items-center w-16 h-16 mx-auto rounded-2xl bg-orange-500/15 border border-orange-500/30 mb-4">
          <CheckCircle2 className="w-9 h-9 text-orange-400" strokeWidth={2.2} />
        </div>
        <h4 className="font-display font-bold text-white text-xl mb-2">
          Solicitud enviada correctamente
        </h4>
        <p className="text-ink-300 text-sm leading-relaxed max-w-md mx-auto">
          Nos pondremos en contacto contigo en breve para organizar la recogida.
          Gracias por confiar en Autogruas Marín.
        </p>
        <button
          onClick={reset}
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white text-sm font-semibold transition-colors"
        >
          Enviar otra solicitud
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
        <Truck className="w-6 h-6 text-orange-400" strokeWidth={2.2} />
        Solicitud de recogida de vehículo con grúa
      </h4>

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
          <label className={labelClass}>Teléfono (obligatorio) <span className={requiredClass}>*</span></label>
          <input type="tel" className={inputClass} value={data.telefono} onChange={(e) => update('telefono', e.target.value)} required />
        </div>
        <div>
          <label className={labelClass}>Correo electrónico (opcional)</label>
          <input type="email" className={inputClass} value={data.email} onChange={(e) => update('email', e.target.value)} />
        </div>
      </div>

      {/* Lugar */}
      <div className={sectionTitleClass}>📍 Lugar de recogida</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className={labelClass}>Dirección o ubicación de recogida <span className={requiredClass}>*</span></label>
          <input className={inputClass} value={data.direccion} onChange={(e) => update('direccion', e.target.value)} required />
        </div>
        <div>
          <label className={labelClass}>Código postal</label>
          <input className={inputClass} value={data.cp} onChange={(e) => update('cp', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Municipio</label>
          <input className={inputClass} value={data.municipio} onChange={(e) => update('municipio', e.target.value)} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass}>Provincia</label>
          <input className={inputClass} value={data.provincia} onChange={(e) => update('provincia', e.target.value)} />
        </div>
      </div>

      {/* Lugar de entrega (porte) */}
      <div className={sectionTitleClass}>🏁 Lugar de entrega (en caso de porte de un punto a otro)</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className={labelClass}>Dirección o ubicación de entrega</label>
          <input className={inputClass} value={data.direccionEntrega} onChange={(e) => update('direccionEntrega', e.target.value)} placeholder="Opcional" />
        </div>
        <div>
          <label className={labelClass}>Código postal</label>
          <input className={inputClass} value={data.cpEntrega} onChange={(e) => update('cpEntrega', e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Municipio</label>
          <input className={inputClass} value={data.municipioEntrega} onChange={(e) => update('municipioEntrega', e.target.value)} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass}>Provincia</label>
          <input className={inputClass} value={data.provinciaEntrega} onChange={(e) => update('provinciaEntrega', e.target.value)} />
        </div>
      </div>

      {/* Vehículo */}
      <div className={sectionTitleClass}>🚗 Datos del vehículo</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Marca y modelo <span className={requiredClass}>*</span></label>
          <input className={inputClass} value={data.marcaModelo} onChange={(e) => update('marcaModelo', e.target.value)} required />
        </div>
        <div>
          <label className={labelClass}>Color <span className={requiredClass}>*</span></label>
          <input className={inputClass} value={data.color} onChange={(e) => update('color', e.target.value)} required />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass}>Matrícula (opcional)</label>
          <input className={inputClass} value={data.matricula} onChange={(e) => update('matricula', e.target.value)} placeholder="Ejemplo: 1234 ABC" />
        </div>
      </div>

      {/* Estado */}
      <div className={sectionTitleClass}>ℹ️ Estado del vehículo</div>
      <div className="space-y-4">
        <div>
          <label className={labelClass}>¿El vehículo tiene llaves? <span className={requiredClass}>*</span></label>
          <div className="flex gap-3">
            {['Sí', 'No'].map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => update('llaves', o)}
                className={radioClass(data.llaves === o)}
              >
                {o}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className={labelClass}>¿Dispone de documentación? <span className={requiredClass}>*</span></label>
          <div className="flex gap-3">
            {['Sí', 'No'].map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => update('documentacion', o)}
                className={radioClass(data.documentacion === o)}
              >
                {o}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className={labelClass}>¿El vehículo arranca?</label>
          <div className="flex gap-3">
            {['Sí', 'No'].map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => update('arranca', o)}
                className={radioClass(data.arranca === o)}
              >
                {o}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className={labelClass}>Campo de texto libre</label>
          <textarea
            className={inputClass + ' min-h-[80px] resize-y'}
            placeholder='Ejemplo: "Está en un garaje", "La dirección exacta es...", "Hay que avisar antes de llegar", etc.'
            value={data.notas}
            onChange={(e) => update('notas', e.target.value)}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={!valid || sending}
        className="mt-6 w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold shadow-lg shadow-orange-500/30 transition-all"
      >
        {sending ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" strokeWidth={2.5} />
            Enviando...
          </>
        ) : (
          <>
            <Truck className="w-5 h-5" strokeWidth={2.5} />
            Solicitar recogida
          </>
        )}
      </button>
    </form>
  );
}
