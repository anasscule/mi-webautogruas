import React,{useRef,useState} from 'react';
import {Cog,Settings2,Wrench,Car,Camera,CheckCircle2,MessageCircle,ShieldCheck,Send,AlertTriangle,FileText} from 'lucide-react';
import {initialIntake,validateIntake,intakeKinds,normalizePlate,estimatePlateYear,validPlate} from './intake-validation.mjs';
import './MarinPublicIntake.css';

// Only the public intake endpoint is exposed; backend credentials stay in Supabase.
const INTAKE_ENDPOINT='https://elknryhfrxqvzxevmlpy.supabase.co/functions/v1/marin-public-intake';
const support='https://wa.me/34649870725?text='+encodeURIComponent('Hola, necesito ayuda para identificar los datos de un recambio.');
const options={fuel:[['','Seleccionar combustible'],['diesel','Diésel'],['gasolina','Gasolina'],['hibrido','Híbrido'],['electrico','Eléctrico'],['otro','Otro']],gear:[['','Seleccionar tipo'],['manual','Manual'],['automatica','Automática'],['cvt','CVT'],['robotizada','Robotizada']]};
function Field({name,label,required=true,hint,options,form,errors,onChange,type='text',placeholder='',maxLength=100,inputMode,autoComplete}){
 const props={id:'intake-'+name,name,value:form[name]||'',required,'aria-invalid':!!errors[name],'aria-describedby':errors[name]?'err-'+name:hint?'hint-'+name:undefined,onChange:e=>onChange(name,e.target.value)};
 return <div className="mpi-field"><label htmlFor={props.id}>{label}{required&&<span className="mpi-required"> *</span>}</label>{options?<select {...props}>{options.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select>:name==='notes'?<textarea {...props} rows={3} maxLength={500} placeholder={placeholder}/>:<input {...props} type={type} maxLength={maxLength} inputMode={inputMode} autoComplete={autoComplete} placeholder={placeholder}/>}
 {errors[name]?<small className="mpi-field-error" id={'err-'+name}>{errors[name]}</small>:hint?<small id={'hint-'+name}>{hint}</small>:null}</div>
}
export default function MarinPublicIntake(){
 const [form,setForm]=useState(initialIntake),[errors,setErrors]=useState({}),[photo,setPhoto]=useState(null),[busy,setBusy]=useState(false),[receipt,setReceipt]=useState(null),[message,setMessage]=useState('');
 const key=useRef(crypto.randomUUID()),guard=useRef(false),top=useRef(null),fileInput=useRef(null);
 const plateEstimate=estimatePlateYear(form.plate);
 const edit=(name,value)=>{
  key.current=crypto.randomUUID();
  setForm(f=>{
   if(name==='kind')return {...initialIntake(),brand:f.brand,model:f.model,year:f.year,yearSource:f.yearSource,plate:f.plate,vehicleVariant:f.vehicleVariant,displacementCc:f.displacementCc,vin:f.vin,customer:f.customer,phone:f.phone,notes:f.notes,privacy:f.privacy,kind:value};
   if(name==='plate'){const plate=value.toUpperCase();const changed=normalizePlate(plate)!==normalizePlate(f.plate);return {...f,plate,...(changed&&f.yearSource==='plate_estimate'?{year:'',yearSource:'manual'}:{})}}
   if(name==='year')return {...f,year:value,yearSource:'manual'};
   return {...f,[name]:value};
  });
  setErrors(e=>name==='kind'?{...(e.photo?{photo:e.photo}:{})}:{...e,[name]:undefined,...(name==='plate'?{year:undefined}:{})});setMessage('');
 };
 const useEstimatedYear=()=>{if(!plateEstimate||plateEstimate.from!==plateEstimate.to)return;key.current=crypto.randomUUID();setForm(f=>({...f,year:String(plateEstimate.from),yearSource:'plate_estimate'}));setErrors(e=>({...e,year:undefined}));setMessage('')};
 const addPhoto=e=>{const f=e.target.files?.[0]||null;if(f&&(f.size>3*1024*1024||!/\.(jpe?g|png|webp|pdf)$/i.test(f.name))){setPhoto(null);e.target.value='';setErrors(old=>({...old,photo:'El archivo debe ser JPG, PNG, WebP o PDF y pesar como máximo 3 MB.'}));return}key.current=crypto.randomUUID();setPhoto(f);setErrors(e=>({...e,photo:undefined}))};
 const focusError=(issues)=>{setTimeout(()=>{const first=Object.keys(issues)[0];document.getElementById('intake-'+first)?.focus();if(first==='form')top.current?.scrollIntoView({behavior:'smooth'})},30)};
 const submit=async e=>{
  e.preventDefault();if(guard.current||receipt)return;
  const valid=validateIntake(form);if(!valid.ok){setErrors(e=>({...valid.errors,...(e.photo?{photo:e.photo}:{})}));setMessage('Revisa los campos marcados.');focusError(valid.errors);return}
  if(errors.photo){setMessage('Corrige o elimina el archivo adjunto.');return}
  guard.current=true;setBusy(true);setMessage('');
  try{
   const body=new FormData();body.append('data',JSON.stringify(form));body.append('idempotency',key.current);if(photo)body.append('photo',photo);
   const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),45000);
   let response;try{response=await fetch(INTAKE_ENDPOINT,{method:'POST',body,signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});}finally{clearTimeout(timeout)}
   let value;try{value=await response.json()}catch{value=null}
   if(response.ok&&value?.status==='ok'&&value.reference){setReceipt(value);setPhoto(null);setForm(initialIntake());window.scrollTo({top:0,behavior:'smooth'});return}
   if(value?.status==='conflict')key.current=crypto.randomUUID();
   setErrors(value?.errors||{});setMessage(value?.message||'No hemos podido enviar tu consulta. Inténtalo de nuevo.');if(value?.errors)focusError(value.errors);
  }catch{setMessage('No hemos podido conectar. Reintenta sin cambiar los datos para evitar una solicitud duplicada.')}
  finally{guard.current=false;setBusy(false)}
 };
 const field=(name,label,extra={})=><Field key={name} name={name} label={label} form={form} errors={errors} onChange={edit} {...extra}/>;
 return <main className="mpi-page" ref={top}>
  <header className="mpi-brand"><a href="/" aria-label="Inicio de Autogrúas y Desguaces Marín"><img src="/images/logo/sin_fondo.png" alt="Autogrúas y Desguaces Marín"/></a><span>RECAMBIOS · AUTOGRÚAS MARÍN</span><a className="mpi-home" href="/">Volver a la web</a></header>
  {receipt?<section className="mpi-card mpi-success" role="status"><CheckCircle2 size={66}/><h1>¡Solicitud recibida!</h1><p>Gracias por confiar en nosotros. Nuestro equipo revisará tu consulta y te atenderá por WhatsApp lo antes posible.</p><div className="mpi-receipt"><small>Tu referencia</small><strong>{receipt.reference}</strong></div>{receipt.attachmentSaved===false&&<p className="mpi-warning">Hemos guardado la consulta, pero no se pudo guardar la ficha. Puedes enviárnosla por WhatsApp indicando tu referencia.</p>}<a className="mpi-help" href={support} target="_blank" rel="noopener noreferrer"><MessageCircle size={20}/> Contactar con nosotros</a><button type="button" className="mpi-secondary" onClick={()=>{key.current=crypto.randomUUID();setReceipt(null);setErrors({});setMessage('')}}>Solicitar otro recambio</button></section>:<>
  <section className="mpi-intro"><h1>Solicita tu recambio</h1><p>Cuéntanos qué pieza necesitas. Nosotros buscaremos la mejor opción y te contactaremos.</p></section>
  <div className="mpi-warning"><AlertTriangle size={25}/><div><strong>IMPORTANTE: introduce los datos exactos</strong><p>Para motores necesitamos el bastidor, el código de motor y la potencia exacta en kW. No inventes datos. Si tienes dudas, te mostramos dónde encontrarlos.</p></div></div>
  <form className="mpi-card" onSubmit={submit} noValidate>
   <fieldset disabled={busy}>
    <h2>¿Qué recambio necesitas?</h2>
    <div className="mpi-kinds" role="group" aria-label="Tipo de recambio">{[['motor',Cog],['caja',Settings2],['otro',Wrench]].map(([k,Icon])=><button type="button" className={'mpi-kind '+(form.kind===k?'active':'')} aria-pressed={form.kind===k} key={k} onClick={()=>edit('kind',k)}><Icon size={28}/><strong>{intakeKinds[k]}</strong></button>)}</div>
    <h2><Car size={22}/> Identifica tu vehículo</h2>
    <div className="mpi-plate-box">
     {field('plate','Matrícula (opcional)',{required:false,placeholder:'Ej. 1234 LMG',maxLength:18,autoComplete:'off',hint:'Escríbela para estimar la fecha de matriculación en España.'})}
     {plateEstimate?<div className="mpi-plate-result" role="status"><div><strong>Matriculación aproximada: {plateEstimate.label}</strong><small>Según las series españolas. Un vehículo importado o rematriculado puede ser anterior. No identifica el motor.{form.yearSource==='plate_estimate'?' Año orientativo añadido a la solicitud.':''}</small></div>{plateEstimate.from===plateEstimate.to&&form.year!==String(plateEstimate.from)&&<button type="button" className="mpi-secondary" onClick={useEstimatedYear}>{form.year?'Usar año estimado':'Rellenar año'}</button>}</div>:normalizePlate(form.plate).length>=4&&validPlate(form.plate)?<small className="mpi-plate-note">No podemos estimar el año de esta matrícula. Introduce el año de la ficha técnica.</small>:null}
    </div>
    <div className="mpi-required-box">
     <div className="mpi-grid">
      {field('vin','Número de bastidor (VIN)',{placeholder:'17 caracteres',maxLength:23,hint:'Campo E de la ficha técnica. En antiguas: Número de identificación.'})}
      {form.kind==='motor'&&<>{field('code','Código exacto del motor',{placeholder:'Ej. G9U 650 / BKC',maxLength:40,hint:'Campo P.5 o Motor → Tipo en fichas antiguas. Escribe el código, sin el prefijo del combustible.'})}{field('kw','Potencia (kW)',{placeholder:'Ej. 88',inputMode:'decimal',maxLength:8,hint:'Campo P.2. En fichas antiguas: Potencia fiscal/real, el número a la derecha de la barra.'})}</>}
      {form.kind==='caja'&&<>{field('code','Código de caja',{required:!form.oem.trim(),placeholder:'Ej. HXS / DQ250',maxLength:40,hint:'Introduce el código exacto o la referencia OEM.'})}{field('oem','Referencia OEM',{required:!form.code.trim(),placeholder:'Referencia del fabricante',maxLength:40})}{field('gearType','Tipo de caja',{options:options.gear})}{form.gearType!=='cvt'&&field('gears','Número de marchas',{placeholder:'Ej. 6',inputMode:'numeric',maxLength:2})}</>}
      {form.kind==='otro'&&<>{field('part','Pieza que necesitas',{placeholder:'Ej. Faro delantero izquierdo',maxLength:100})}{field('position','Posición / lado',{required:false,placeholder:'Ej. izquierda, derecha, delantero',maxLength:70})}</>}
     </div>
     <details className="mpi-guide"><summary><FileText size={17}/> ¿Dónde encuentro los datos en mi ficha técnica?</summary>
      <div className="mpi-guide-grid">
       <div><strong>Bastidor</strong><span>Ficha moderna: <b>E</b></span><small>Ficha antigua: «Número de identificación», arriba.</small></div>
       {form.kind==='motor'&&<><div><strong>Código de motor</strong><span>Ficha moderna: <b>P.5</b></span><small>Ficha antigua: «Motor: Tipo», columna derecha. Si no consta, revisa la etiqueta o grabado del motor.</small></div><div><strong>Potencia en kW</strong><span>Ficha moderna: <b>P.2</b></span><small>Ficha antigua: «Potencia fiscal/real (CVF/kW)». Ej. 15,09 / <b>88</b> → escribe 88, no los CV fiscales.</small></div></>}
      </div>
     </details>
    </div>
    <details className="mpi-privacy mpi-extra" open={['brand','model','year','fuel','oem','vehicleVariant','displacementCc'].some(k=>errors[k])?true:undefined}><summary>Más datos del vehículo (opcionales)</summary><div className="mpi-grid">
     {field('brand','Marca',{required:false,placeholder:'Ej. Renault',maxLength:45,autoComplete:'off'})}
     {field('model','Modelo',{required:false,placeholder:'Ej. Master',maxLength:65})}
     {field('year','Año de primera matriculación',{required:false,placeholder:'Ej. 2007',maxLength:4,inputMode:'numeric',hint:form.yearSource==='plate_estimate'?'Año orientativo por matrícula · corrígelo si no coincide con la ficha.':'Si lo conoces, consulta la ficha o permiso de circulación.'})}
     {form.kind==='motor'&&field('fuel','Combustible',{required:false,options:options.fuel})}
     {form.kind!=='caja'&&field('oem','Referencia OEM',{required:false,placeholder:'Si la conoces',maxLength:40})}
     {field('vehicleVariant','Tipo / variante / versión',{required:false,placeholder:'Campo D.2',maxLength:100})}
     {field('displacementCc','Cilindrada (cm³)',{required:false,placeholder:'Ej. 2463 · campo P.1',inputMode:'numeric',maxLength:5})}
    </div></details>
    <a className="mpi-help" href={support} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> ¿No encuentras los datos obligatorios? Te ayudamos por WhatsApp</a>
    <label className="mpi-upload" htmlFor="intake-photo"><Camera size={27}/><div><strong>Adjuntar foto de la ficha técnica (opcional)</strong><small>JPG, PNG, WebP o PDF · máximo 3 MB. Oculta los datos que no sean necesarios.</small></div></label>
    <input id="intake-photo" ref={fileInput} className="mpi-file" type="file" accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf" onChange={addPhoto}/>
    {photo&&<div className="mpi-photo"><FileText size={17}/><span>{photo.name}</span><button type="button" onClick={()=>{key.current=crypto.randomUUID();setPhoto(null);if(fileInput.current)fileInput.current.value='';setErrors(e=>({...e,photo:undefined}))}}>Quitar</button></div>}
    {errors.photo&&<div><small className="mpi-field-error">{errors.photo}</small><button type="button" className="mpi-clear-file" onClick={()=>{setPhoto(null);setErrors(e=>({...e,photo:undefined}));if(fileInput.current)fileInput.current.value='';key.current=crypto.randomUUID()}}>Quitar adjunto</button></div>}
    {field('notes','Observaciones',{required:false,placeholder:'Cualquier detalle adicional sobre la pieza'})}
    <h2><MessageCircle size={22}/> Datos de contacto</h2>
    <div className="mpi-grid">{field('customer','Nombre completo',{placeholder:'Tu nombre',autoComplete:'name',maxLength:100})}{field('phone','Teléfono / WhatsApp',{placeholder:'Ej. 600 000 000',type:'tel',inputMode:'tel',autoComplete:'tel',maxLength:26,hint:'Si es extranjero, añade el prefijo internacional.'})}</div>
    <details className="mpi-privacy"><summary><ShieldCheck size={17}/> Información de privacidad</summary><p>Desguace y Autogrúas Marín utilizará estos datos, incluida la matrícula opcional, y los documentos que adjuntes para identificar el recambio, gestionar tu solicitud y contactar contigo. Los datos se guardan en la herramienta interna y no se publican. Puedes consultar o solicitar la gestión de tus datos escribiendo a <a href="mailto:ventas.automarin@gmail.com">ventas.automarin@gmail.com</a>. No se te solicita una dirección de entrega ni datos de pago.</p></details>
    <label className="mpi-check"><input id="intake-privacy" type="checkbox" checked={form.privacy} onChange={e=>edit('privacy',e.target.checked)} required/><span>He leído la información de privacidad y solicito que me contacten para gestionar esta consulta. *</span></label>{errors.privacy&&<small className="mpi-field-error">{errors.privacy}</small>}
    <div className="mpi-trap" aria-hidden="true"><label>Dejar vacío<input tabIndex={-1} autoComplete="off" value={form.website} onChange={e=>edit('website',e.target.value)}/></label></div>
    {message&&<div role="alert" className="mpi-form-error">{message}</div>}
    <button className="mpi-submit" type="submit" disabled={busy}><Send size={23}/>{busy?'Enviando solicitud…':'Enviar solicitud'}</button>
   </fieldset>
  </form></>}
  <footer className="mpi-footer">Desguace y Autogrúas Marín · Adra, Almería <a href="tel:+34649870725">649 87 07 25</a></footer>
 </main>
}
