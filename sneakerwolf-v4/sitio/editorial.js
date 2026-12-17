'use strict'
document.body.className='doble'
const credito=p=>({co:'Nike SNKRS · Converse',cn:'Converse',cl:'Converse',cg:'Converse',np:'Nike',rt:'Nike SB',v:'VEJA',vb:'VEJA'})[p.id]||p.marca
const pictos={
 menu:'M2 7h20M2 16h20',buscar:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
 perfil:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M3 22a9 8 0 0 1 18 0',
 bolsa:'M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 1 1 8 0v3',
 favorito:'M12 21 3 12C-2 5 7-1 12 6 17-1 26 5 21 12Z',
 vista:'M2 3h8v8H2zM14 3h8v8h-8zM2 14h8v8H2zM14 14h8v8h-8z'}
const icon=k=>`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="${pictos[k]}" stroke="currentColor" stroke-width="1.55" fill="none" stroke-linejoin="round"/></svg>`
const favoritos=new Set(JSON.parse(localStorage.getItem('sw4-fav')||'[]').filter(id=>por(id)))
let uniforme=localStorage.getItem('sw4-grid')==='1'
const contextos={}
const grupos={ropa:['Playeras','Trajes de baño'],calzado:['Tenis','Sandalias'],accesorios:['Accesorios']}
const titulos={ropa:'Ropa',calzado:'Tenis y sandalias',accesorios:'Accesorios'}
function cabecera(){
 const total=Object.values(estado.bolsa).reduce((a,x)=>a+x,0)
 $('header').innerHTML=`<div class="barra"><div><button data-accion="menu" aria-label="Menú" aria-haspopup="dialog">${icon('menu')}</button><a href="#catalogo">Catálogo</a></div>${logo}<div><a href="#buscar" aria-label="Buscar">${icon('buscar')}</a><a href="#perfil" aria-label="Mi perfil">${icon('perfil')}</a><a href="#bolsa" aria-label="Bolsa, ${total} artículos">${icon('bolsa')}<b class="${total?'llena':''}">${total}</b></a></div></div>`
}
function mega(){
 const columna=(titulo,links)=>`<div><h2>${titulo}</h2>${links.map(([txt,url])=>`<a href="#${url}">${txt}</a>`).join('')}</div>`
 return `<nav class="mega">${columna('Comprar',[['Todo el catálogo','catalogo'],['Playeras','cat-Playeras'],['Trajes de baño','cat-Trajes de baño'],['Tenis','cat-Tenis'],['Sandalias','cat-Sandalias'],['Accesorios','cat-Accesorios']])}
 ${columna('Marcas',[...new Set(pares.filter(x=>!x.archivo).map(x=>x.marca))].map(m=>[m,'marca-'+m]))}
 ${columna('Sneakerwolf',[['Converse Play','pieza-cn'],['VEJA Campo','pieza-vb'],['Mi perfil','perfil'],['Mis pedidos','pedidos'],['Tienda y ayuda','tienda']])}
 <a href="#pieza-vb"><img src="medios/vb-3.webp" alt="VEJA Campo blanco y azul en uso">VEJA Campo ↗</a></nav>`
}
const fav=p=>`<button class="fav" data-accion="favorito" data-id="${p.id}" aria-label="Favorito, ${nombre(p)}" aria-pressed="${favoritos.has(p.id)}">${icon('favorito')}</button>`
const modo=()=>`<button data-accion="modo" aria-pressed="${uniforme}">${icon('vista')}${uniforme?'Editorial':'Uniforme'}</button>`
const precio=p=>p.archivo?(p.demo?'Solo exhibición':p.id==='rt'?'Solo archivo':'Vendido · Archivo'):dinero(p.precio)
function fichaCorta(p){
 const tallas=p.tallas.filter(t=>disponible(p,t)).map(unidad)
 return `<article class="panel ${p.categoria==='Playeras'?'prenda':''}"><div class="cuadro">
 <a href="#pieza-${p.id}" aria-label="${nombre(p)}">${img(p.id,0,true)}${p.vistas>1?img(p.id,1,true):''}</a>
 <span class="tono">${p.color}</span>${fav(p)}
 <div class="avance">${p.archivo?'Archivo':tallas.join(' · ')||'Sin tallas'}<a href="#pieza-${p.id}">Ver pieza ↗</a></div></div>
 <div class="pie"><a href="#pieza-${p.id}"><strong>${nombre(p)}</strong><span>${precio(p)}</span></a>
 ${p.archivo?'':`<button class="mas" title="Vista rápida" data-accion="rapido" data-id="${p.id}" aria-label="Vista rápida de ${nombre(p)}">＋</button>`}</div></article>`
}
function mosaico(lista){
 const piezas=lista.map(fichaCorta)
 const sesion=(id,n,titulo)=>`<a class="sesion" href="#pieza-${id}">${img(id,n,true)}<span>${titulo} ↗</span></a>`
 if(lista.length>=5&&lista.includes(por('vb')))piezas.splice(1,0,sesion('vb',3,'VEJA Campo · Blanco y azul'))
 if(lista.length>=7&&lista.includes(por('np')))piezas.splice(7,0,sesion('np',4,'Dunk Low · Archivo'))
 if(lista.length>=6&&lista.includes(por('xot')))piezas.splice(lista.includes(por('vb'))?4:1,0,sesion('xot',3,'Off-White · Spray Arrow'))
 if(lista.length>=9&&lista.includes(por('xck')))piezas.splice(lista.length>20?13:8,0,sesion('xck',2,'Calvin Klein · Logo frontal'))
 // Bandas completas de doce columnas, sin reordenar el catálogo.
 const bandas=[[5,3,4],[7,5],[3,5,4],[4,3,5],[5,7]]
 const plano=[]
 for(let i=0;plano.length<piezas.length;i++){
  const faltan=piezas.length-plano.length
  plano.push(...(faltan<=4?[[0],[6],[7,5],[5,3,4],[7,5,4,8]][faltan]:bandas[i%bandas.length]))
 }
 const paneles=piezas.map((html,i)=>{
  const entero=i%10===0||i%10===5
  return html.replace('class="',`class="banda${plano[i]} ${entero?'entero ':''}`)
 }).join('')
 return `<div class="comic ${uniforme?'regular':''}">${paneles}</div>`
}
function listado(k){
 const base=pares.filter(p=>grupos[k].includes(p.categoria)&&!['cn','cl'].includes(p.id))
 const c=contextos[k]??={}
 let lista=base.filter(p=>(!c.tipo||p.categoria===c.tipo)&&(!c.marca||p.marca===c.marca)&&(!c.talla||disponible(p,c.talla)))
 if(c.precio)lista.sort((a,b)=>(a.precio-b.precio)*(c.precio==='Menor precio'?1:-1))
 lista.sort((a,b)=>Number(a.archivo)-Number(b.archivo))
 const filtro=(campo,titulo,op)=>`<select data-campo="${campo}" aria-label="${titulo} de ${titulos[k]}"><option value="">${titulo}</option>${[...new Set(op)].map(x=>`<option ${c[campo]===x?'selected':''}>${x}</option>`).join('')}</select>`
 return `<div class="herramientas"><h2>${titulos[k]}</h2>${k==='accesorios'?'':`<div>${filtro('tipo','Categoría',grupos[k])}${filtro('marca','Marca',base.map(p=>p.marca))}${filtro('talla','Talla',base.flatMap(p=>p.tallas))}${filtro('precio','Precio',['Menor precio','Mayor precio'])}</div>${modo()}`}</div>
 ${lista.length?mosaico(lista):'<p>Sin resultados.</p><button data-accion="todo">Limpiar filtros</button>'}`
}
function inicio(){
 return `<div class="camp">
 <a class="principal" href="#pieza-cn"><figure>${img('cn')}</figure><div><h1><small>Converse × Comme des Garçons</small>Play Chuck 70</h1><p>Negro · ${dinero(por('cn').precio)}</p><span>Ver par ↗</span></div></a>
 <a class="negra" href="#pieza-cl">${img('cl')}<div><span>Marfil · ${dinero(por('cl').precio)} ↗</span></div></a>
 <a class="macro" href="#pieza-cn" aria-label="Detalle de Converse Play negro">${img('cn',2)}</a></div>
 <div class="franja"><div class="atajos"><a href="#catalogo">Catálogo ↗</a><button data-accion="saltar" data-id="ropa">Ropa ↓</button><button data-accion="saltar" data-id="calzado">Calzado ↓</button></div><span>Selección y precios de demo</span></div>
 ${['ropa','calzado','accesorios'].map(k=>`<section class="grupo" tabindex="-1" id="${k}">${listado(k)}</section>`).join('')}
 <div class="fin"><a href="#tienda">Tienda y asistencia en Mazatlán ↗</a> · Fin de la colección · <a href="#inicio">Volver arriba ↑</a></div>`
}
function perfil(){
 const lista=pares.filter(p=>favoritos.has(p.id))
 return `<section class="perfil"><h1>Mi perfil</h1><p>Invitado · Demostración local</p>
 <a href="#pedidos">Mis pedidos (${estado.pedidos.length}) ↗</a><button data-accion="resetperfil">Restablecer perfil</button>
 <h2>Favoritos (${lista.length})</h2>${lista.length?mosaico(lista):'<p>Usa el corazón de cada producto para guardarlo aquí.</p><a href="#catalogo">Explorar catálogo ↗</a>'}</section>`
}
function extras(p){
 const variantes=pares.filter(x=>x.nombre===p.nombre&&x.marca===p.marca)
 const links=variantes.length>1?variantes.map(x=>`<a href="#pieza-${x.id}" aria-current="${p===x}">${x.color}</a>`).join(''):''
 return `<div class="colores">${links}</div>`
}
let ultimaRuta=""
function montarRuta(r){
 if(r==='perfil')main.innerHTML=perfil()
 else if(r.startsWith('marca-')||r.startsWith('cat-')){
  if(ultimaRuta===r)return catalogo()
  limpiarFiltros();ultimaRuta=r
  let valor;try{valor=decodeURIComponent(r.slice(r.indexOf("-")+1))}catch{valor=""}
  if(r.startsWith('marca-'))marca=valor
  else filtro=valor
  catalogo()
 }else main.innerHTML=inicio()
}
function cambiarVista(){
 uniforme=!uniforme
 localStorage.setItem('sw4-grid',uniforme?'1':'0')
 document.querySelectorAll('.comic').forEach(g=>g.classList.toggle('regular',uniforme))
 document.querySelectorAll('[data-accion=modo]').forEach(b=>{b.setAttribute('aria-pressed',uniforme);b.lastChild.textContent=uniforme?'Editorial':'Uniforme'})
}
async function editorial(a,b,id){
 if(a==='saltar'){const destino=document.getElementById(id);destino.focus({preventScroll:true});destino.scrollIntoView({block:'start'})}
 if(a==='menu')abrir('Menú',mega())
 if(a==='modo')cambiarVista()
 if(a==='todo'){const g=b.closest('.grupo');contextos[g.id]={};g.innerHTML=listado(g.id);g.querySelector('select').focus()}
 if(a==='favorito'){
  favoritos.has(id)?favoritos.delete(id):favoritos.add(id)
  localStorage.setItem('sw4-fav',JSON.stringify([...favoritos]))
  b.setAttribute('aria-pressed',favoritos.has(id))
  if(url()==='perfil'){mostrar();main.focus()}
 }
 if(a==='resetperfil')abrir('Restablecer perfil','<h2>¿Restablecer el perfil?</h2><p>Se borrarán los favoritos, la bolsa y los pedidos de prueba. Se recuperará el stock inicial.</p><button data-accion="cerrar">Cancelar</button><button class="cta" data-accion="borrar">Restablecer</button>')
 if(a==='borrar'){await tienda.reiniciar();sessionStorage.removeItem('sw4-entrega');localStorage.removeItem('sw4-grid');localStorage.removeItem('sw4-fav');location.reload()}
}
document.addEventListener('change',e=>{
 const campo=e.target.dataset.campo
 if(!campo)return
 const g=e.target.closest('.grupo')
 contextos[g.id][campo]=e.target.value
 g.innerHTML=listado(g.id)
 g.querySelector('[data-campo="'+campo+'"]').focus({preventScroll:true})
})

const carga=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries)if(isIntersecting){
  target.src=target.dataset.src
  target.removeAttribute('data-src')
  carga.unobserve(target)
 }
},{rootMargin:'0px'})
new MutationObserver(()=>{
 carga.disconnect()
 document.querySelectorAll('img[data-src]:first-child').forEach(i=>carga.observe(i))
}).observe(main,{subtree:true,childList:true})

function alternativa(e){
 if(e.pointerType==="touch")return
 const i=e.target.closest?.('.cuadro')?.querySelector('img+img[data-src]')
 if(i){i.src=i.dataset.src;i.removeAttribute('data-src')}
}
main.addEventListener('pointerover',alternativa)
main.addEventListener('focusin',alternativa)
