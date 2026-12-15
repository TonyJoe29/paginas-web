import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs'
import assert from 'node:assert/strict'

const { presupuesto } = JSON.parse(readFileSync('web.json', 'utf8'))
const archivos = ['index.html', 'estilo.css', 'sitio.js', 'fotos/sala.jpg',
  'fotos/pasillo.jpg', 'fotos/recepcion.jpg', 'fotos/equipo.jpg']
const total = archivos.reduce((bytes, ruta) => bytes + statSync(ruta).size, 0)
assert(total <= presupuesto.total, 'Exceso de presupuesto del sitio completo')
mkdirSync('dist/fotos', {recursive:true})
for (const ruta of archivos) copyFileSync(ruta, 'dist/' + ruta)
console.log('Bytes del sitio completo', total)
