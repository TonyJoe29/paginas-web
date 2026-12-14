import {mkdirSync, readFileSync, writeFileSync, copyFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const read = file => readFileSync('src/'+file,'utf8')
const menu = JSON.parse(read('carta.json'))
const order = ['Aguachiles','Ceviches','Cócteles','Para picar','Molcajete','Ostiones','Tacos','Entradas','Ensaladas','Sashimi','Camarones','Filetes','Pescados','Pulpo','Chicharrones','Carne','Infantil','Bebidas','Postre']
assert.deepEqual(Object.keys(menu).sort(), [...order].sort())
const id = name => name.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll(' ','-')
const safe = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function row([name,{detalle,mxn}]) {
  assert(Object.keys(mxn).length)
  const prices = Object.entries(mxn).map(([size,value])=>{
    assert(value===null || (Number.isInteger(value) && value>0))
    return '<span>'+(size==='Precio'?'':safe(size)+' ')+ '<b>'+(value===null?'Consultar':'$'+value)+'</b></span>'
  })
  return '<li class="plato"><div><strong>'+safe(name)+'</strong>'+(detalle?'<small>'+safe(detalle)+'</small>':'')+'</div><div class="prices">'+prices.join(' ')+'</div></li>'
}
const index = order.map(k=>'<a href="#'+id(k)+'">'+k+'</a>').join('')
const sections = order.map((k,i)=>'<section tabindex="-1" id="'+id(k)+'"><h3><em>'+String(i+1).padStart(2,'0')+'</em> '+k+'</h3><small>MXN · Precios por confirmar</small><ul>'+Object.entries(menu[k]).map(row).join('')+'</ul><div class="acciones"><a class="back" href="#carta">↑ Ver la carta</a><a class="back" href="#visita">Cómo llegar ↗</a></div></section>').join('\n')
mkdirSync('dist',{recursive:true})
for(const f of ['estilo.css','app.js','anton.woff2','camaron.svg']) copyFileSync('src/'+f,'dist/'+f)
writeFileSync('dist/index.html',read('index.html').replace('<!--indice-->',()=>index).replace('<!--menu-->',()=>sections))
