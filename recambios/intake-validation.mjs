export const initialIntake=()=>({kind:'motor',brand:'',model:'',year:'',vin:'',code:'',kw:'',fuel:'',gearType:'',gears:'',oem:'',part:'',position:'',customer:'',phone:'',notes:'',privacy:false,website:''});
const normalized=v=>typeof v==='string'?v.normalize('NFKC').replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim():'';
export const intakeReference=v=>normalized(v).toUpperCase().replace(/\s/g,'');
export const intakeVin=v=>intakeReference(v).replace(/-/g,'');
export const intakePhone=v=>{
 const s=normalized(v);if(!/^(?:\+|00)?[0-9\s().-]{9,24}$/.test(s))return '';
 let n=s.replace(/\D/g,'');if(s.startsWith('00'))n=n.slice(2);else if(!s.startsWith('+')&&n.length===9)n='34'+n;
 return /^[1-9]\d{8,14}$/.test(n)&&!/^(\d)\1+$/.test(n)?'+'+n:'';
};
const validRef=v=>/^[A-Z0-9][A-Z0-9._/-]{1,39}$/.test(v)&&!/^[A-HJ-NPR-Z0-9]{17}$/.test(v)&&!['NOSE','NODISPONIBLE','DESCONOCIDO','NINGUNO','N/A','NA','UNKNOWN','000','0000'].includes(v)&&!/^0+$/.test(v);
const fuels={'diesel':'Diésel','gasolina':'Gasolina','hibrido':'Híbrido','electrico':'Eléctrico','otro':'Otro'};
const boxes={'manual':'Manual','automatica':'Automática','cvt':'CVT','robotizada':'Robotizada'};
export const intakeKinds={motor:'Motor',caja:'Caja de cambios',otro:'Otro recambio'};
export function validateIntake(input,now=new Date()){
 const r=input&&typeof input==='object'&&!Array.isArray(input)?input:{};
 const errors={};
 const value=(k,max,min=1)=>{const s=normalized(r[k]);if(s.length<min||s.length>max)errors[k]='Introduce un dato válido.';return s};
 const kind=Object.hasOwn(intakeKinds,r.kind)?r.kind:'';
 if(!kind)errors.kind='Selecciona el recambio.';
 const brand=value('brand',45,2),model=value('model',65,1);
 const year=normalized(r.year);if(!/^\d{4}$/.test(year)||Number(year)<1900||Number(year)>now.getFullYear()+1)errors.year='Introduce el año de fabricación.';
 const vin=intakeVin(r.vin);if(!/^[A-HJ-NPR-Z0-9]{17}$/.test(vin)||/^(\w)\1+$/.test(vin))errors.vin='Introduce el bastidor exacto de 17 caracteres (campo E).';
 const customer=value('customer',100,2);if(!/\p{L}/u.test(customer))errors.customer='Introduce tu nombre.';
 const phone=intakePhone(r.phone);if(!phone)errors.phone='Introduce un teléfono válido con prefijo si es extranjero.';
 if(r.privacy!==true)errors.privacy='Debes leer y aceptar la información de privacidad.';
 if(normalized(r.website))errors.form='No se pudo validar la solicitud.';
 const code=intakeReference(r.code),oem=intakeReference(r.oem);
 let kw='',configuration='',part='',position='';
 if(kind==='motor'){
  if(!validRef(code))errors.code='Introduce el código exacto de motor (campo P.5 o etiqueta del motor).';
  const power=normalized(r.kw).replace(',','.');if(!/^\d{1,4}(?:\.\d{1,2})?$/.test(power)||Number(power)<=0||Number(power)>2000){errors.kw='Introduce los kW exactos de la ficha (campo P.2).'}else kw=String(Number(power));
  if(!Object.hasOwn(fuels,r.fuel))errors.fuel='Selecciona el combustible.';else configuration=fuels[r.fuel];
  if(oem&&!validRef(oem))errors.oem='La referencia OEM no es válida.';
 }else if(kind==='caja'){
  if(!code&&!oem)errors.code='Introduce el código de caja o su referencia OEM exacta.';
  if(code&&!validRef(code))errors.code='El código de caja no es válido.';
  if(oem&&!validRef(oem))errors.oem='La referencia OEM no es válida.';
  if(!Object.hasOwn(boxes,r.gearType))errors.gearType='Selecciona el tipo de caja.';
  const gears=normalized(r.gears);if(r.gearType!=='cvt'&&(!/^\d{1,2}$/.test(gears)||Number(gears)<1||Number(gears)>20))errors.gears='Indica el número de marchas.';
  configuration=Object.hasOwn(boxes,r.gearType)?boxes[r.gearType]+(r.gearType==='cvt'?'':' · '+gears+' marchas'):'';
 }else if(kind==='otro'){
  part=value('part',100,3);position=normalized(r.position);if(position.length>70)errors.position='Introduce una posición más corta.';
  if(!validRef(oem))errors.oem='Introduce una referencia OEM exacta de la pieza.';
  configuration=position;
 }
 const notes=normalized(r.notes);if(notes.length>500)errors.notes='Máximo 500 caracteres.';
 const data={kind,brand,model,vehicle:(brand+' '+model).slice(0,120),year,vin,customer,phone,code:kind==='otro'?'':code,kw,oem,configuration,part,position,notes,stage:kind==='otro'?'Pendiente identificación':'Buscando',mode:'supervised',next_contact:'',powerHint:''};
 return {ok:Object.keys(errors).length===0,errors,data};
}
export function intakeSearchKey(data){return JSON.stringify([data?.kind,data?.code,data?.kw,data?.oem,data?.vehicle])}
export function classifyOnlineSearch(payload){
 const results=Array.isArray(payload?.results)?payload.results:[];
 const coverage=Array.isArray(payload?.coverage)?payload.coverage:[];
 if(payload?.status==='ok'){
  const errors=coverage.some(x=>x.status!=='ok'&&x.status!=='not_configured');
  return {state:errors?'partial':results.length?'ready':'no_results',retry:false,count:results.length};
 }
 return {state:'error',retry:payload?.status==='wait'||payload?.status==='error',count:0};
}
export const ONLINE_PUBLIC_PATH='/?solicitar_recambio=1';
