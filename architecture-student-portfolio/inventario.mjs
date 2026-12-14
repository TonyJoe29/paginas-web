import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {projects} from './fuente/datos.mjs'
const rows=[['archivo','proyecto','autor','fuente','licencia','tipo','uso','atribucion','bytes','sha256','limite']]
for(const name of fs.readdirSync('dist').sort()){
 const data=fs.readFileSync('dist/'+name)
 const project=projects.find(p=>name.startsWith(p.key))?.title??(name==='index.html'||name==='modulo.svg'?'Umbral':name==='circuito.svg'?'Intersección':name.startsWith('materia')?'Casa Patio':'General')
 const type=name.split('.').pop()
 const local='Producción original del piloto'
 let author=local,src='build.mjs',license='Demo local sin licencia pública',role='Documento',credit='Perfil ficticio',limit='Uso interno'
 if(type==='webp'||type==='svg'){
  src='fuente/geometria.mjs + '+(type==='svg'?'fuente/planos.mjs y fuente/estudios.mjs':'render.cjs y fuente/visor.js')
  role=type==='svg'?'Dibujo conceptual':name.includes('-v')?'Perspectiva':'Axonometría de respaldo'
  limit='Sin validación constructiva'
  if(type==='webp'){credit='Three.js + M1–M3 Poly Haven CC0';license+=' y mapas CC0'}
 }
 if(name.startsWith('materia')){
  src=['concrete','wood_floor','wood_textured_concrete'][Number(name[7])]
  author=src==='concrete'?'Rob Tuytel':'Dimitrios Savva'
  src='https://polyhaven.com/a/'+src
  role='Muestra material';credit=author+' / Poly Haven';license='CC0';limit='Reducción WebP'
 }
 if(type==='css'){src='publico/estilo.css';role='Identidad e interacción'}
 if(type==='js'){src='fuente/app.js + visor.js + Three.js 0.187.0';author+=' y autores Three.js';license+=' y MIT Three.js';role='Exploración 3D';credit='Aviso MIT en el archivo y M1–M3 CC0'}
 if(name==='contexto.jpg'){author='Wonderlane';src=fs.readFileSync('investigacion/INVENTARIO.md','utf8').match(/https:\/\/commons[^)]+/)[0];license='CC BY 2.0';role='Contexto de perfil';credit='Wonderlane · Archivo 11 mayo 2009 · Recorte';limit='No documenta edificio ni actualidad'}
 rows.push([name,project,author,src,license,type,role,credit,data.length,createHash('sha256').update(data).digest('hex'),limit])
}
fs.writeFileSync('investigacion/entrega.csv',rows.map(r=>r.map(v=>JSON.stringify(String(v))).join(',')).join('\n')+'\n')
