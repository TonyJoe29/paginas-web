import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

const leer = ruta => JSON.parse(readFileSync('datos/' + ruta + '.json','utf8'))
const fotos = leer('fotos')
const carta = leer('carta')
const imagenes = new Map(fotos.map(f => [f.nombre, f]))
const archivos = new Set(['estilos.css','interacciones.js','marca/pako.svg','marca/pako-apilado.svg',
  'marca/mapa.svg','fuentes/anton.woff2','fuentes/dm-sans.woff2'])
const texto = s => {
  assert(typeof s === 'string' && s.trim())
  return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
}
assert.equal(imagenes.size, fotos.length)
for (const f of fotos) {
  assert.equal(f.variantes.length,3)
  let previo = 0
  for (const v of f.variantes) {
    assert(/^fotos\/[a-z0-9-]+\.webp$/.test(v.archivo) && v.ancho > previo && v.alto > 0)
    const datos = readFileSync('sitio/' + v.archivo)
    assert.equal(createHash('sha256').update(datos).digest('hex'), v.sha256, v.archivo)
    assert.equal(datos.length,v.bytes)
    previo = v.ancho
  }
}
function foto(id, ancho='100vw', vertical=false, principal=false) {
  const f = imagenes.get(id)
  assert(f && f.prioridad !== 'reserva',id)
  const conjunto = serie => serie.variantes.map(v => {
    archivos.add(v.archivo)
    return v.archivo + ' ' + v.ancho + 'w'
  }).join(', ')
  const v = f.variantes[0]
  const corte = principal ? 1024 : 700
  const fuente = vertical ? '<source media="(max-width: '+corte+'px) and (orientation: portrait)" srcset="'+conjunto(imagenes.get(id.replace('horizontal','vertical')))+'" sizes="100vw">' : ''
  return '<picture data-foto="'+id+'">'+fuente+'<img src="'+v.archivo+'" srcset="'+conjunto(f)+'" sizes="'+ancho+'" width="'+v.ancho+'" height="'+v.alto+'" alt="'+texto(f.alt)+'" '+(principal?'fetchpriority="high"':'loading="lazy"')+'></picture>'
}
const mitad = '(max-width: 767px) 100vw, 50vw'
const slides = ['01-patio','02-fachada','03-pako','04-desayuno','05-al-patio'].map((id,i)=>foto(id+'-horizontal','100vw',true,i===0))
const vista = {
  portada: slides[0], resto: slides.slice(1).join(''),
  retrato: foto('03-pako-horizontal',mitad), molienda: foto('09-molienda',mitad),
  camino: foto('05-al-patio-horizontal','100vw',true),
  fachada: foto('02-fachada-horizontal',mitad),
  galeria: ['08-reposteria','10-charla','11-sobremesa'].map((id,i)=>foto(id,i===1?mitad:'(max-width: 767px) 50vw, 30vw')).join(''),
  producto: foto('04-desayuno-horizontal',mitad), tabs:'', paneles:''
}
const categorias=new Set(), nombres=new Set()
for (const {id,nombre,productos,foto:imagen} of carta.categorias) {
  assert(/^[a-z]+$/.test(id) && !categorias.has(id) && productos.length)
  categorias.add(id)
  vista.tabs += '<button role="tab" id="tab-'+id+'" aria-controls="'+id+'">'+texto(nombre)+'</button>'
  const precios = productos.map(p=>{
    assert(Number.isSafeInteger(p.centimos) && p.centimos>0 && !nombres.has(p.nombre))
    nombres.add(p.nombre)
    return '<div><dt>'+texto(p.nombre)+'</dt><dd>'+(p.centimos/100).toFixed(2).replace('.',',')+' €</dd></div>'
  })
  vista.paneles += '<div id="'+id+'"><h3>'+texto(nombre)+'</h3><dl>'+precios.join('')+'</dl><template>'+foto(imagen,mitad)+'</template></div>'
}
assert.deepEqual([...categorias],['calientes','frios','reposteria'])
const html = readFileSync('sitio/index.html','utf8').replace(/{{(\w+)}}/g,(_,k)=>{
  assert(vista[k],k)
  if (['portada','resto','paneles','tabs'].includes(k)) return vista[k]
  // El navegador puede solicitar fotos lejanas incluso con carga diferida.
  return vista[k].replace(/<picture data-foto="([a-z0-9-]+)">.*?<\/picture>/g, (original,id) => {
    const diferido = original.replaceAll(' srcset=', ' data-srcset=').replaceAll(' src=', ' data-src=')
    const archivo='ligeras/'+id+'.webp'
    archivos.add(archivo)
    const ficha=imagenes.get(id)
    const alto=Math.round(520*ficha.original.alto/ficha.original.ancho)
    const ligera='<picture><img src="'+archivo+'" width="520" height="'+alto+'" alt="'+texto(ficha.alt)+'"></picture>'
    return '<noscript>'+ligera+'</noscript><template class="diferido">'+diferido+'</template>'
  })
})
for (const dir of ['marca','fotos','fuentes','ligeras']) mkdirSync('dist/'+dir,{recursive:true})
for (const file of archivos) copyFileSync('sitio/'+file,'dist/'+file)
writeFileSync('dist/index.html',html)
console.log('Café Pako ·',archivos.size+1,'archivos ·',nombres.size,'productos')
