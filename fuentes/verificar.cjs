const fs=require('node:fs'),assert=require('node:assert/strict');
const path=fs.existsSync('dist/datos.js')?'dist/':'';
const datos=JSON.parse(fs.readFileSync(path+'datos.js','utf8').replace('const normas = ','').trim().slice(0,-1));
const app=fs.readFileSync(path+'app.js','utf8');
assert.equal(datos.length,20);
assert.equal(new Set(datos.map(n=>n.source)).size,20);
assert.deepEqual(datos.filter(n=>n.signer==='Luis Galarreta').map(n=>n.id),[1745,1746,1747]);
assert.equal(datos.filter(n=>n.signer==='Keiko Fujimori').length,17);
assert.equal(datos.filter(n=>n.area==='Seguridad ciudadana').length,12);
assert.equal(datos.filter(n=>n.area==='Fenómeno El Niño').length,8);
assert.deepEqual(Object.values(Object.groupBy(datos,x=>x.date)).map(a=>a.length),[3,3,1,3,2,1,5,1,1]);
datos.forEach((n,i)=>{
 assert.equal(n.id,i+1742);
 assert(n.date>=n.issued && n.date<='2026-12-20');
 assert.match(n.source,/^https:\/\/busquedas\.elperuano\.pe\/dispositivo\/(EX|NL)\/\d+-\d+$/);
 assert(n.cites.every(x=>x.startsWith(n.area.startsWith('Seg')?'2.1.':'2.2.')));
 assert(app.includes(n.icon+':'));
 for(const key of ['article','rule','sample','caveat','people','question','title'])assert(n[key].length>6);
});
console.log('OK · 20/20 fichas y URL únicas, 17+3 firmas, 12+8 por materia, 9 fechas.');
for(const key of ['advantage','benefits','harms','risk','safeguard','focus','metric','basis']){
 assert.equal(new Set(datos.map(d=>d[key])).size,20);
 assert(datos.every(d=>d[key].length>15));
}
assert(datos.every(d=>d.articles && d.sources.length>=2 && d.sources.every(x=>x[1].startsWith('https://'))));
assert(datos.find(d=>d.id===1757).note.includes('Cusco'));
console.log('OK · Análisis individual, normativa, fuentes y controles para 20 decretos.');
