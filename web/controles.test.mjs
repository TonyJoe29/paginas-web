import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,writeFileSync,mkdirSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {validarRuta,revisarArchivo,revisarHTML,revisarDist,validarEvidencia} from './controles.mjs'
const html=`<meta http-equiv="Content-Security-Policy" content="default-src 'self'; form-action 'none'; connect-src 'none'; object-src 'none'; base-uri 'none'"><meta name="robots" content="noindex,nofollow">`
const cfg={rutas:['/'],presupuesto:{codigo:30,imagen:20,lcp:2500,cls:0.1},recorridos:['ok']}
const suite={runId:'r',baseURL:'local',checks:['ok']}
const evidencia=()=>({runId:'r',baseURL:'local',errores:[],enlaces:[[1440,true],[768,true],[390,true],[390,false]].map(([width,js])=>({width,js,ok:true})),interacciones:[{prueba:'Movimiento reducido',resultado:{reduce:true,fotogramas:25,activas:[]}}],paginas:[[1440,true],[768,true],[390,true],[390,false]].map(([width,js])=>({ruta:'/',width,ancho:width,js,lcpMs:100,cls:0}))})
test('rutas confinadas',()=>{
 for(const r of ['../otro','C:/externo','src/../datos','img\\privado','.env','dist','node_modules/a.js'])assert.throws(()=>validarRuta(r))
 assert.equal(validarRuta('src/app.js'),'src/app.js')
})
test('bloquea datos y credenciales sintéticas',()=>{
 assert.throws(()=>revisarArchivo('contactos.json','[]'))
 assert.throws(()=>revisarArchivo('app.js','token="'+ 'x'.repeat(20)+'"'))
})
test('política y destinos de demo',()=>{
 revisarHTML(html)
 for(const change of [html.replace('noindex','index'),html.replace("form-action 'none'","form-action *"),html+'<form action="https://example.invalid">',html+'<script src="//example.invalid/a.js">'])assert.throws(()=>revisarHTML(change))
})
test('rechaza archivos sobrantes y exceso de presupuesto',t=>{
 const dir=mkdtempSync(join(tmpdir(),'control-web-'))
 t.after(()=>rmSync(dir,{recursive:true}))
 mkdirSync(join(dir,'dist'))
 const save=(f,s)=>writeFileSync(join(dir,'dist',f),s)
 save('index.html',html)
 assert.equal(revisarDist(dir,cfg).archivos,1)
 save('main.css','x'.repeat(31))
 assert.throws(()=>revisarDist(dir,cfg),/presupuesto/)
 save('main.css','body{}')
 save('datos.csv','prueba')
 assert.throws(()=>revisarDist(dir,cfg),/Tipo/)
})
test('evidencia válida',()=>assert.equal(validarEvidencia(evidencia(),suite,cfg).vistas,4))
for(const [nombre,romper] of Object.entries({
 'otra ejecución':r=>r.runId='x',
 'sin enlaces de tableta':r=>r.enlaces.splice(1,1),
 'sin muestras de movimiento':r=>r.interacciones[0].resultado.fotogramas=0,
 desborde:r=>r.paginas[0].ancho++,
 'sin móvil estático':r=>r.paginas.pop(),
 'sin LCP':r=>r.paginas[0].lcpMs=null,
 'CLS alto':r=>r.paginas[1].cls=.11,
 'movimiento excesivo':r=>r.interacciones[0].resultado.activas=[300],
 'enlace roto':r=>r.enlaces[0].ok=false,
 'error en navegador':r=>r.errores.push('error')
}))test('bloquea '+nombre,()=>{
 const r=evidencia()
 romper(r)
 assert.throws(()=>validarEvidencia(r,suite,cfg))
})

test('bloquea sustitución de recorridos por etiquetas sin prueba',()=>assert.throws(()=>validarEvidencia(evidencia(),{...suite,checks:['a','b','c']},cfg)))
