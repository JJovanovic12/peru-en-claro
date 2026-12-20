"""Crea una copia autónoma de la guía para consulta local."""
import csv, json, shutil, subprocess
from pathlib import Path

root = Path(__file__).resolve().parents[1]
out = root / '_site'
subprocess.run(['node', str(root/'fuentes/verificar.cjs')], check=True)
out.mkdir(exist_ok=True)
fichas = {p.stem:json.loads(p.read_text(encoding='utf-8')) for p in sorted((root/'_data/decretos').glob('*.json'))}
for name in ['index.html','catalogo.js','estilo.css','app.js','palacio.webp']:
    shutil.copyfile(root/name, out/name)
(out/'datos.js').write_text('const fichasPublicadas = '+json.dumps(fichas,ensure_ascii=False)+';\n',encoding='utf-8')
(out/'indice.json').write_text(json.dumps([{k:item[k] for k in ('id','date','source')} for item in fichas.values()]),encoding='utf-8')
csvname = 'decretos-32743.csv'
plantilla = (root/csvname).read_text(encoding='utf-8')
cabecera = plantilla.splitlines()[3].lstrip('\ufeff')
campos = plantilla.split("assign campos = '")[1].split("'")[0].split()
ultima=max(d['date'] for d in fichas.values())
with (out/csvname).open('w',encoding='utf-8-sig',newline='') as f:
    w = csv.writer(f)
    w.writerow(cabecera.split(','))
    for item in sorted(fichas.values(),key=lambda d:d['id']):
        w.writerow([', '.join(item[key]) if key=='cites' else item[key] for key in campos]+[' | '.join(src[1] for src in item['sources']),ultima])
