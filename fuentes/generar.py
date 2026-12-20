"""Regenera las fichas y la exportación a partir de archivos editables UTF-8."""
from pathlib import Path
import json, csv

base = Path(__file__).resolve().parent
out = base.parent

def read(name):
    return (base/name).read_text(encoding='utf-8')

datos = json.loads(read('info.json'))
refs = json.loads(read('referencias.json'))
fichas = read('fichas.txt').splitlines()
criticas = read('analisis.txt').splitlines()
extra = {
  1742:['ffaa'],1743:['delegacion'],1745:['delegacion'],1746:['datos'],
  1747:['datos'],1748:['datos'],1749:['datos','igualdad'],1750:['datos'],
  1751:['igualdad'],1752:['datos'],1753:['igualdad'],1754:['delegacion'],
  1755:['igualdad'],1756:['juvenil'],1757:['demanda','reporte'],
  1758:['igualdad'],1759:['delegacion'],1760:['igualdad'],1761:['delegacion']
}
assert len(datos)==20 and len(fichas)==100 and len(criticas)==140
for i,item in enumerate(datos):
    header,rule,sample,caveat,more = fichas[i*5:i*5+5]
    num,icon,title,question = header.split('|')
    people,article,tags = more.split('|')
    row,advantage,benefits,harms,risk,safeguard,metric = criticas[i*7:i*7+7]
    code,focus,articles,basis = row.split('|')
    assert int(num)==int(code)==item['id']==1742+i
    item['cites'].sort(key=lambda n:int(n.split('.')[-1]))
    item.update(icon=icon,title=title,question=question,rule=rule,sample=sample,caveat=caveat,people=people,article=article,tags=tags)
    item.update(focus=focus,articles=articles,basis=basis,advantage=advantage,benefits=benefits,harms=harms,risk=risk,safeguard=safeguard,metric=metric)
    item['note']=''
    if item['id']==1757:
        item['note']='El Colegio de Abogados del Cusco cuestionó partes de los artículos 3 y 4. Entre otros puntos, pidió declarar inconstitucional el artículo 230-B. El escrito se difundió el 18 de diciembre de 2026. Esta ficha documenta lo solicitado por la parte demandante, sin afirmar que el Tribunal haya admitido o resuelto la demanda.'
    item['sources']=[refs[k] for k in ['carta','ley'] + extra.get(item['id'],[])]
assert sum(e['signer']=='Keiko Fujimori' for e in datos)==17 and sum(e['area'].startswith('Seguridad') for e in datos)==12
(out/'datos.js').write_text('const normas = '+json.dumps(datos,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
with open(out/'decretos-32743.csv','w',encoding='utf-8-sig',newline='') as csvfile:
    writer=csv.writer(csvfile)
    writer.writerow(['Decreto legislativo','Fecha de publicación','Fecha de emisión','Firma presidencial','Materia','Numerales invocados de la Ley 32743','Tema','Pregunta','Medida','Ejemplo hipotético','Alcance y condiciones','A quién afecta','Referencia','Fuente oficial','Tema del análisis','Ventaja potencial','Posibles beneficiados','Posibles perjudicados','Riesgo constitucional analizado','Constitución del Perú (artículos)','Base normativa','Salvaguardas y recomendaciones','Indicador propuesto','Controversia documentada','Fuentes complementarias','Corte de información'])
    for item in datos:
        fields='id date issued signer area cites title question rule sample caveat people article source focus advantage benefits harms risk articles basis safeguard metric note'
        writer.writerow([', '.join(item[key]) if key=='cites' else item[key] for key in fields.split()]+[' | '.join(src[1] for src in item['sources']),'2026-12-20'])
