'use strict';
const Catalogo=(()=>{
 const meses='enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ');
 function shortDate(s,full=false){
  const [y,m,d]=s.split('-'),mes=meses[+m-1];
  return full?+d+' de '+mes+' de '+y:+d+' '+mes.slice(0,3);
 }
 const fields='signer area icon title question rule sample caveat people article tags focus articles basis advantage benefits harms risk safeguard metric'.split(' ');
 const texto=s=>typeof s==='string'&&s.trim()!==''&&!/[<>\u0000-\u001f]/.test(s)&&!/^\s*[=+@-]/.test(s);
 const enlace=u=>texto(u)&&/^https:\/\/[a-z0-9.-]+\/[^\s"'<>\\]*$/i.test(u);
 const fecha=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
 function validar(d){
  if(!d||!Number.isInteger(d.id)||d.id<1742||d.id>9999)return 'Número';
  if(!fecha(d.issued)||!fecha(d.date)||d.issued<'2026-10-23'||d.issued>d.date)return 'Fechas';
  if(!enlace(d.source)||!/^https:\/\/busquedas\.elperuano\.pe\/dispositivo\/(?:NL|EX)\/\d+-\d+$/.test(d.source))return 'El Peruano';
  for(const key of fields)if(!texto(d[key]))return key;
  if(d.note!==''&&!texto(d.note))return 'note';
  if(!/^[a-z]+$/.test(d.icon))return 'icon';
  const grupo=['','Seguridad ciudadana','Fenómeno El Niño'].indexOf(d.area);
  if(grupo<1||!Array.isArray(d.cites)||!d.cites.length||!d.cites.every(x=>typeof x==='string'&&/^2\.(?:1\.(?:[1-9]|1[0-2])|2\.(?:[1-9]|1[0-5]))$/.test(x))||!d.cites.some(x=>x.startsWith('2.'+grupo+'.')))return 'Ley 32743';
  if(!Array.isArray(d.sources)||d.sources.length<2||!d.sources.every(a=>Array.isArray(a)&&a.length===2&&texto(a[0])&&enlace(a[1])))return 'Fuentes';
  if(!d.sources[0][0].includes('Constitución')||!d.sources.some(a=>a[1]==='https://busquedas.elperuano.pe/dispositivo/EX/2567343-1'))return 'Referencias legales';
  return null;
 }
 function leerCatalogo(lista){
  const ids=new Set(),urls=new Set(),normas=[],errores=[];
  for(const [key,d] of Object.entries(lista)){
   const fallo=validar(d)||(key!=='dl'+d.id?'Nombre de archivo':null);
   if(fallo){errores.push([key,fallo]);continue}
   const codigo=d.source.split('/').pop();
   if(ids.has(d.id)||urls.has(codigo)){errores.push([key,'Repetición']);continue}
   ids.add(d.id);urls.add(codigo);normas.push(d);
  }
  normas.sort((a,b)=>a.date.localeCompare(b.date)||a.id-b.id);
  return {normas,errores};
 }
 return {leerCatalogo,validar,shortDate};
})();
if(typeof module!=='undefined')module.exports=Catalogo;
