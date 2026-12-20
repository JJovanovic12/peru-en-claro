const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const {leerCatalogo,shortDate,validar}=require('../catalogo.js');
const dir=path.join(__dirname,'../_data/decretos');
const datos=Object.fromEntries(fs.readdirSync(dir).filter(f=>f.endsWith('.json')).map(f=>[f.slice(0,-5),JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'))]));
const {normas,errores}=leerCatalogo(datos);
assert.deepEqual(errores,[]);
const inicial=normas.filter(d=>d.id<=1761);
assert.equal(inicial.length,20);
assert.deepEqual(inicial.filter(n=>n.signer==='Luis Galarreta').map(n=>n.id),[1745,1746,1747]);
assert.equal(inicial.filter(n=>n.signer==='Keiko Fujimori').length,17);
assert.equal(inicial.filter(n=>n.area==='Seguridad ciudadana').length,12);
assert.equal(inicial.filter(n=>n.area==='Fenómeno El Niño').length,8);
assert.equal(new Set(inicial.map(n=>n.date)).size,9);
for(const key of ['advantage','benefits','harms','risk','safeguard','focus','metric','basis','sample']){
 assert.equal(new Set(normas.map(d=>d[key])).size,normas.length,key);
 assert(normas.every(d=>d[key].length>15),key);
}
assert(datos.dl1757.note.includes('Cusco'));
const ejemplo={...datos.dl1761,id:9999,date:'2027-01-01',source:'https://busquedas.elperuano.pe/dispositivo/EX/0000000-0'};
const sim=leerCatalogo({...datos,dl9999:ejemplo});
assert.equal(sim.normas.length,normas.length+1);
assert.equal(shortDate(ejemplo.date,true),'1 de enero de 2027');
assert.equal(leerCatalogo({...datos,dl9999:{...ejemplo,source:datos.dl1742.source}}).errores.length,1);
assert.equal(leerCatalogo({...datos,repetido:datos.dl1742}).normas.length,normas.length);
for(const invalida of [{sample:''},{risk:''},{source:'https://ejemplo.com/'},{date:'2026-11-31'},{title:'<script>'},{cites:['2.2.31']},{metric:'=1'}])assert(validar({...ejemplo,...invalida}));
console.log('OK · '+normas.length+' fichas, fuentes y análisis. Superadas las pruebas de alta, año nuevo, duplicados y campos inválidos.');
