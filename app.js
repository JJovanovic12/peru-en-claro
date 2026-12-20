'use strict';
const $ = q=>document.querySelector(q);
const all = q=>Array.from(document.querySelectorAll(q));
const paths={
 shield:'M12 3 4 6v6q0 6 8 10 8-4 8-10V6z M8.5 12l2.5 2.5L16 9',
 scale:'M12 3v17M5 21h14M3 7l9-2 9 2M5 7l-4 8h8zM19 7l-4 8h8zM1 15q4 5 8 0M15 15q4 5 8 0',
 wallet:'M20 9V7H5a2 2 0 0 1 0-4h12v4M3 5v13q0 2 2 2h15v-4m1-6h-5a3 3 0 0 0 0 6h5zM16 13h.4',
 building:'M2 8l10-5 10 5v1H2z M5 12v6m5-6v6m4-6v6m5-6v6M2 21h20',
 file:'M5 3h10l5 5v13H5zM14 3v6h6M9 13h7m-7 4h5',
 network:'M9 3h6v6H9zM3 15h6v6H3zM15 15h6v6h-6zM12 9v3M6 15v-3h12v3',
 passport:'M5 2h12q2 0 2 2v16q0 2-2 2H5zM8 18h8M8 10a4 4 0 1 0 8 0 4 4 0 1 0-8 0M8 10h8m-4-4q-3 4 0 8 3-4 0-8',
 leaf:'M20 3Q19 6 12 6C2 6 2 20 11 20q11 0 9-17ZM3 22l12-12',
 cap:'M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v8',
 badge:'M6 9a6 6 0 1 0 12 0A6 6 0 1 0 6 9M8 14 6 22l6-3 6 3-2-8M10 9l1 1 3-3',
 box:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
 bridge:'M2 20V5m20 15V5M2 9q10 11 20 0M2 14h20M5 11v3m14-3v3M2 18h20',
 phone:'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2M10 5h4M11 19h2',
 water:'M12 2C10 6 5 10 5 14a7 7 0 0 0 14 0c0-4-5-8-7-12zM9 14q0 3 3 3',
 basket:'M2 9h20l-3 11H5zM6 9l5-6m7 6-5-6M9 13l.5 4m5-4-.5 4',
 waves:'M2 6q3-3 7 0t7 0q3-3 6 0M2 12q3-3 7 0t7 0q3-3 6 0M2 18q3-3 7 0t7 0q3-3 6 0',
 pen:'M15 5l4 4M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zM13 21h8',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 down:'M6 9l6 6 6-6',search:'M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0m12 5 6 6',
 sliders:'M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8zM13 15h4v4h-4z',
 next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',sort:'M7 3v18m-4-4 4 4 4-4M17 21V3m-4 4 4-4 4 4',
 calendar:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16',x:'M6 6l12 12M6 18 18 6',
 bulb:'M9 17v-2a7 7 0 1 1 6 0v2zM10 21h4M12 16v-5',
 info:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M12 11v5m0-9v.4',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'
};
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const {shortDate,leerCatalogo}=Catalogo;
const {normas,errores}=leerCatalogo(typeof fichasPublicadas==='undefined'?{}:fichasPublicadas);
if(errores.length||!normas.length){
 const alerta=$('#problema');
 alerta.hidden=false;
 alerta.textContent='Hay fichas que no se pudieron cargar. El total puede ser parcial. Recarga la página o consulta El Peruano.';
}
if(!normas.length)throw new Error('Fichas no disponibles');
const ultima=normas.at(-1);
$('#conteo').textContent=normas.length;
document.title=normas.length+' decretos legislativos · Perú en claro';
$('#ultima').textContent='Última publicación incluida · '+shortDate(ultima.date)+' '+ultima.date.slice(0,4);
const firmantes=new Set(normas.map(d=>d.signer));
for(const nombre of firmantes){
 const group=$('.sign'), button=document.createElement('button'), count=document.createElement('strong');
 if(group.querySelector('button')){const line=document.createElement('span');line.className='vline';group.append(line)}
 count.textContent=normas.filter(d=>d.signer===nombre).length;
 button.dataset.sign=nombre;
 button.append(nombre+' ',count);
 group.append(button);
 $('#firma').add(new Option(nombre,nombre));
}
const tone=d=>d.area.startsWith('Seg')?'sec':'fen';
const areas=['Todos','Seguridad ciudadana','Fenómeno El Niño'];
const mobile=matchMedia('(max-width:760px)');
const modal=$('#mobile');
let current=ultima.id,area=0,asc=false,results=[],view='decretos',onDay=ultima.date;
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function filter(){
 const signer=$('#firma').value;
 const query=normalize($('#query').value.trim()).replace(/^d\.?\s*(?:leg\.?|l\.?)\s*/,'').split(/\s+/);
 results=normas.filter(d=>(!area||d.area===areas[area])&&(!signer||d.signer===signer)&&query.every(q=>normalize([d.id,d.title,d.question,d.people,d.rule,d.sample,d.caveat,d.tags,d.signer,d.area,d.focus,d.risk,d.benefits,d.harms,d.articles,d.note,d.advantage,d.metric,d.safeguard,d.basis,...d.cites].join(' ')).includes(q)));
 if(!asc)results.reverse();
 if(!results.some(d=>d.id===current))current=results[0]?.id;
 const isFiltered=!!(signer||area||$('#query').value);
 $('#firma').classList.toggle('filtered',!!signer);
 $('.activeFilter').hidden=!isFiltered;
 $('#filterLabel').textContent=[area?areas[area]:'',signer?'Firma de '+signer:'',$('#query').value?'Búsqueda «'+$('#query').value+'»':''].filter(Boolean).join(' · ');
 $('#total').textContent=results.length+(results.length===1?' decreto':' decretos');
 $('#order').innerHTML=icon('sort')+(asc?'Más antiguos':'Más recientes');
 all('.chip').forEach((b,i)=>b.setAttribute('aria-pressed',i===area));
 all('[data-sign]').forEach(b=>{b.classList.toggle('on',signer===b.dataset.sign);b.setAttribute('aria-pressed',signer===b.dataset.sign)});
 $('.split').hidden=results.length===0;
 $('#empty').hidden=results.length!==0;
 $('#list').innerHTML=results.map(row).join('');
 $('#list').scrollTop=0;
 render(false);
}
function row(d){
 return '<button class="row '+tone(d)+'" data-dl="'+d.id+'"><span class="pic">'+icon(paths[d.icon]?d.icon:'file')+'</span><span class="rowText"><span class="rowMeta"><span class="num">D. Leg. '+d.id+'</span> · '+shortDate(d.date)+'</span><span class="rowTitle">'+d.title+'</span></span><span class="chev">'+icon('next')+'</span></button>';
}
function analysis(d){
 const context=d.note?'<div class="challenge"><h3>Cuestionamiento documentado</h3><p>'+d.note+'</p></div>':'';
 const refs=d.sources.map(([name,url])=>'<a target="_blank" rel="noopener" href="'+url+'">'+name+'</a>').join('');
 return '<div class="critical">'+
 '<section class="gain"><h3>'+icon('bulb')+'Ventaja potencial</h3><p>'+d.advantage+'</p></section>'+
 '<div class="sides"><section><h3>Posibles beneficiados</h3><p>'+d.benefits+'</p></section>'+
 '<section><h3>Posibles perjudicados</h3><p>'+d.harms+'</p></section></div>'+
 '<section class="rights"><h3>'+icon('scale')+'Riesgo constitucional</h3><p>'+d.risk+'</p><a href="'+d.sources[0][1]+'" target="_blank" rel="noopener">Constitución · Arts. '+d.articles+'</a></section>'+
 context+'<section><h3>Qué conviene comprobar</h3><p>'+d.safeguard+'</p></section>'+
 '<section><h3>Cómo medir el efecto</h3><p>'+d.metric+'</p></section>'+
 '<details><summary>Fundamento y fuentes del análisis</summary><p>'+d.basis+'.</p><div class="sourceList">'+refs+'</div></details></div>';
}
function render(open=true){
 const i=results.findIndex(d=>d.id===current);if(i<0){$('#detail').innerHTML='';return}
 const d=results[i],critical=view==='analisis';
 all('#list .row').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.dl)===current));
 let html='<article class="'+tone(d)+'"><div class="top"><span class="badge">'+icon(tone(d)==='sec'?'shield':'waves')+d.area+'</span><span class="date">'+icon('calendar')+shortDate(d.date,true)+'</span></div>'+
 '<h2>'+(critical?d.focus:d.question)+'</h2><div class="sub"><b>D. Leg. '+d.id+'</b> · Firma de '+d.signer+(d.signer==='Luis Galarreta'?' en funciones presidenciales':'')+'<button type="button" class="switch" data-toggle>'+icon(critical?'book':'scale')+(critical?'Ver ejemplo sencillo':'Ver análisis crítico')+'</button></div>'+
 (critical?analysis(d):
 '<h3>Qué cambia</h3><p>'+d.rule+'</p><div class="sample"><h3>'+icon('bulb')+'Ejemplo sencillo</h3><p>'+d.sample+'</p></div>'+
 '<h3>'+icon('info')+'Para tener en cuenta</h3><p>'+d.caveat+'</p><div class="audience"><b>A quién afecta</b> · '+d.people+'</div>')+
 '<details><summary>Artículos y fecha de emisión</summary><p>'+d.article+'.</p><p>Ley 32743 · '+d.cites.join(', ')+'.</p><p>Emitido el '+shortDate(d.issued,true)+' y publicado el '+shortDate(d.date,true)+'.</p></details>'+
 '<div class="links"><a href="'+d.source+'" target="_blank" rel="noopener">'+icon('book')+'Leer en El Peruano</a><div class="navbtns"><span>'+(i+1)+' de '+results.length+'</span>'+
 '<button data-step="-1" aria-label="Decreto anterior" '+(!i?'disabled':'')+'>'+icon('prev')+'</button><button data-step="1" aria-label="Decreto siguiente" '+(i===results.length-1?'disabled':'')+'>'+icon('next')+'</button></div></div></article>';
 $('#detail').innerHTML=html;
 if(mobile.matches&&open){$('#bodyMobile').innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0;$('#close').focus({preventScroll:true})}
 if(!mobile.matches){const li=$('#list [aria-pressed=true]'),list=$('#list');const rect=li.getBoundingClientRect(),r=list.getBoundingClientRect();if(rect.top<r.top||rect.bottom>r.bottom)list.scrollTop+=rect.top-r.top-50;
 if(open&&$('#detail').getBoundingClientRect().top<0)$('#detail').scrollIntoView({block:'start'})}
}
function clear(){area=0;$('#query').value='';$('#firma').value='';filter()}
function selectNorm(id){
 if(!['decretos','analisis'].includes(view)){show('decretos',true);clear()}
 current=id;
 history.replaceState(null,'','#'+(view==='analisis'?'analisis-':'dl-')+current);
 render();
}
function show(section,scroll=false){
 view=section;
 const visible=section==='analisis'?'decretos':section;
 $('#critIntro').hidden=section!=='analisis';
 all('.content>section').forEach(el=>el.hidden=el.id!==visible);
 all('nav a').forEach(el=>{if(el.hash==='#'+section)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
 if(scroll)document.getElementById(visible).scrollIntoView({block:'start'});
}
function route(){
 if(modal.open)modal.close();
 const hash=location.hash.slice(1);
 const deep=hash.match(/^(dl|analisis)-(\d{4})$/);
 if(deep&&normas.some(n=>n.id===+deep[2])){
   show(deep[1]==='analisis'?'analisis':'decretos',true);clear();selectNorm(+deep[2]);return;
 }
 const target=['cronologia','casos','fuentes','decretos','analisis'].includes(hash)?hash:'decretos';
 show(target);
 if(['decretos','analisis'].includes(target))filter();
 if(hash && hash!=='contenido')window.scrollTo(0,0);
}
function resetHash(){history.replaceState(null,'','#'+(view==='analisis'?'analisis':'decretos'))}
function refresh(){resetHash();filter()}
$('#areas').innerHTML=areas.map((a,i)=>'<button class="chip '+(i===2?'fen':'')+'" data-area="'+i+'" aria-label="'+a+'">'+(i?icon(i===1?'shield':'waves'):'')+'<span>'+(i===0?'Todos':i===1?'Seguridad':'El Niño')+'</span><strong>'+normas.filter(d=>!i||d.area===a).length+'</strong></button>').join('');
all('.chip').forEach((el,i)=>el.onclick=()=>{area=i;refresh()});
$('#order').onclick=()=>{asc=!asc;current=null;refresh()};
$('#query').oninput=refresh;$('#firma').onchange=refresh;
$('#reset').onclick=$('#clear').onclick=()=>{resetHash();clear()};
all('[data-sign]').forEach(el=>el.onclick=()=>{
 const value=$('#firma').value;clear();$('#firma').value=value===el.dataset.sign?'':el.dataset.sign;
 show(view==='analisis'?'analisis':'decretos');refresh();
});
function hideModal(){modal.close();resetHash()}
$('#close').onclick=hideModal;
modal.addEventListener('cancel',resetHash);
modal.addEventListener('click',e=>{if(e.target===modal)hideModal()});
modal.addEventListener('close',()=>$('#bodyMobile').innerHTML='');
mobile.addEventListener('change',()=>{if(!mobile.matches&&modal.open)modal.close();render(false)});
document.addEventListener('click',e=>{
 if(e.target.closest('[data-toggle]')){
   show(view==='analisis'?'decretos':'analisis');selectNorm(current);
   if(!mobile.matches)$('#detail').scrollIntoView({block:'start'});
   return;
 }
 const dl=e.target.closest('[data-dl]'),step=e.target.closest('[data-step]'),day=e.target.closest('[data-day]');
 if(dl){e.preventDefault();selectNorm(+dl.dataset.dl)}
 if(step){let d=results[results.findIndex(x=>x.id===current)+Number(step.dataset.step)];if(d)selectNorm(d.id)}
 if(day){onDay=day.dataset.day;timeline()}
});
const days=[...new Set(normas.map(d=>d.date))];
const escala=5/Math.max(5,...days.map(dt=>normas.filter(d=>d.date===dt).length));
$('#bars').innerHTML=days.map(dt=>{
 const group=normas.filter(n=>n.date===dt);
 const a=group.filter(n=>tone(n)==='sec').length,b=group.length-a;
 const segment=(t,n)=>n?'<span class="'+t+'" style="--count:'+(n*escala)+'">'+n+'</span>':'';
 return '<button class="day" data-day="'+dt+'" aria-label="'+shortDate(dt,true)+', '+a+' de seguridad, '+b+' de El Niño"><b>'+group.length+'</b><span class="stack'+(a*b?'':' mono')+'" >'+segment('fen',b)+segment('sec',a)+'</span><small>'+shortDate(dt)+'</small></button>';
}).join('');
function timeline(){
 all('.day').forEach(b=>b.setAttribute('aria-pressed',b.dataset.day===onDay));
 const n=normas.filter(d=>d.date===onDay),sum=normas.filter(d=>d.date<=onDay).length;
 $('#ondate').innerHTML='<h3>'+shortDate(onDay,true)+' · '+sum+' acumulados</h3><div class="panel">'+n.map(row).join('')+'</div>';
}
$('#orig').innerHTML=normas.map(d=>'<a href="'+d.source+'" target="_blank" rel="noopener">D. Leg. '+d.id+'</a>').join('');
const questions=[
 [1744,'Alguien presta su billetera digital para cobrar cupos y sabe que son extorsiones. ¿Corre un riesgo penal aunque no haga las amenazas?',['Sí, facilitar el cobro puede ser sancionado.','Solo si hizo personalmente la llamada.'],0,'El uso consciente de la cuenta para canalizar el cobro puede ser sancionado. Recibir dinero por error es una situación distinta.'],
 [1753,'Una familia recibe ayuda directa del INDECI al tercer día de una inundación. ¿El municipio queda libre de sus funciones?',['Sí, el INDECI lo reemplaza durante quince días.','No, el municipio conserva sus responsabilidades.'],1,'La entrega directa es excepcional durante los primeros 15 días y no elimina las funciones regionales ni municipales.'],
 [1759,'Una tubería cruza el terreno de un futuro puente. ¿Qué debe hacer su titular, como regla, en 20 días hábiles desde la notificación?',['Entregar información sobre la interferencia.','Terminar de mover la tubería.'],0,'El plazo se refiere a informar. Puede ampliarse, con sustento, hasta 40 días hábiles adicionales.'],
 [1757,'En una investigación por extorsión se pide el registro de llamadas según el artículo 230-B. ¿Incluye la grabación de lo que se dijo?',['Sí, cualquier registro de llamadas incluye el audio.','No, se trata de datos como el número, la hora y la duración.'],1,'Se exigen necesidad, un delito comprendido en la norma y control judicial posterior. Esta vía no autoriza escuchar el contenido.'],
 [1750,'Una agricultora aparece en el padrón de productores. ¿Ya tiene asegurado un bono?',['Sí, la inscripción basta para recibirlo.','No, debe reunir los requisitos del programa.'],1,'El padrón ayuda a identificar beneficiarios potenciales. Si un dato restringe el acceso, la agricultora puede solicitar revisión humana.']
];
let q=0,hits=0;
function quiz(){
 const el=$('#quiz');
 if(q===questions.length){el.innerHTML='<span class="label">Resultado</span><h3>Acertaste '+hits+' de '+q+' casos</h3><button class="solid">Volver a practicar</button>';el.querySelector('button').onclick=()=>{q=hits=0;quiz()};return}
 const [id,title,options,correct,why]=questions[q];
 el.innerHTML='<div class="label">Caso '+(q+1)+' de 5</div><h3>'+title+'</h3>'+options.map((s,i)=>'<button class="answer"><b>'+('AB'[i])+'</b>'+s+'</button>').join('')+'<div role="status" id="feedback"></div>';
 const buttons=all('.answer');buttons.forEach((el,i)=>el.onclick=()=>{
 buttons.forEach(b=>b.disabled=true);buttons[correct].classList.add('good');
 if(i===correct)hits++;else el.classList.add('bad');
 $('#feedback').innerHTML='<div class="feedback"><b>'+(i===correct?'¡Correcto!':'La respuesta es la '+('AB'[correct])+'.')+'</b><p>'+why+'</p></div><div class="quizfooter"><a href="#dl-'+id+'" data-dl="'+id+'">Ver D. Leg. '+id+'</a><button class="solid">'+(q===4?'Ver resultado':'Siguiente caso')+'</button></div>';
 $('.quizfooter button').onclick=()=>{q++;quiz()};
 });
}
window.addEventListener('hashchange',route);
timeline();quiz();filter();route();
