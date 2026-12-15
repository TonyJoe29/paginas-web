'use strict'
const ruta=document.body.className, $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog')
const fotos={j:'DD8WR1Op06-',v:'DGEI2YjymW9',y:'Cwi24tVOUPB',m:'DFOaIzSSswX'}
const pares=[
 ['j','Jordan','Jordan 1 Black Patent Gold','Negro, blanco y dorado',3990,'Corte alto. Paneles negros brillantes y un acento dorado sobre el costado blanco.','Diciembre de 2024',26],
 ['v','VEJA','Campo','Blanco y negro',3290,'Perfil bajo. La V oscura y el talón negro contrastan con la suela clara.','Febrero de 2025',28],
 ['y','Yeezy','Slide','Azul',2190,'Sandalia abierta de líneas redondeadas y suela dentada.','Agosto de 2023',24]
].map(([id,marca,nombre,color,precio,descripcion,fecha,falta])=>({id,marca,nombre,color,precio:precio*100,descripcion,fecha,falta}))
const tallas=[24,25,26,27,28]
const indice=Object.fromEntries(pares.flatMap(p=>tallas.map(t=>[p.id+t,{sku:p.id+t,p,t,precio:p.precio,unidades:t===p.falta?0:2}])))
const por=id=>pares.find(p=>p.id===id)
const dinero=n=>'$'+(n/100).toLocaleString('es-MX')+' MXN'
const envio=(n,m)=>m==='local'?0:m==='expres'?24900:m==='normal'?(n>=250000?0:14900):NaN
const modos={local:'Recoger en Mazatlán · 1–2 días hábiles',normal:'Nacional · 3–6 días hábiles',expres:'Exprés · 1–3 días hábiles'}
const url=()=>location.hash.slice(1)||'inicio'
const normal=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
const nombre=p=>p.id==='j'?p.nombre:p.marca+' '+p.nombre
const img=(id)=>`<img class="foto" width="640" height="640" src="../originales/${fotos[id]}.jpg" alt="${id==='m'?'Playera blanca con letras negras, vista de espaldas en la tienda':nombre(por(id))+' · '+por(id).color}">`
const link=(u,t)=>`<a class="cta" href="#${u}">${t} <span aria-hidden="true">↗</span></a>`
const muestrario=()=>`<div class="nota">Selección histórica · Venta simulada</div>`
const logo='<a href="#inicio" class="firma"><img src="../originales/perfil.jpg" width="75" height="75" alt="Sneakerwolf MZT · Inicio"></a>'
let estado,talla=0,seleccion=0,filtro='',busca='',metodo='normal',par,revision,origen='',timer,ocupado=false,duo=['j','v']
const disponible=(p,t)=>estado.stock[p.id+t]>(estado.bolsa[p.id+t]||0)
function aviso(t){
 $('#mensaje').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#mensaje').textContent='',4000)
}
function cabecera(){
 const total=Object.values(estado.bolsa).reduce((a,x)=>a+x,0)
 $('header').innerHTML=`${muestrario()}<div class="nav">${logo}<nav><a href="#catalogo">Catálogo</a><button data-accion="ayuda" class="amplio">Ayuda</button></nav><div class="util"><a href="#buscar" aria-label="Buscar"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l7 7"/></svg><span class="amplio">Buscar</span></a><a href="#bolsa">Bolsa (${total})</a></div></div>`
}
function selector(p){
 return `<div class="tallas">${tallas.map(t=>`<button data-accion="talla" data-t="${t}" aria-pressed="${seleccion===t}" aria-disabled="${!disponible(p,t)}">${t}</button>`).join('')}</div>`
}
function elegir(p){
 return `<div class="elegir"><div class="linea"><b>Talla MX en cm</b><button data-accion="ayuda">Guía de tallas</button></div>${selector(p)}
 <p class="stock" role="status">${seleccion?'Talla elegida · '+seleccion+' cm':'Las tallas tachadas no están disponibles.'}</p>
 <button data-accion="agregar" class="cta">Agregar a la bolsa <span>＋</span></button></div>`
}
function fichaCorta(p,rapido=false){
 return `<article><a class="producto" href="#pieza-${p.id}">${img(p.id)}<div class="info"><h3>${nombre(p)}</h3><div>${p.color}</div><strong>${dinero(p.precio)}</strong></div></a>
 ${rapido?`<button class="rapido" data-accion="rapido" data-id="${p.id}">Elegir talla <span>＋</span></button>`:''}</article>`
}
function mosaico(lista,rapido){
 return `<div class="mosaico">${lista.map(p=>fichaCorta(p,rapido)).join('')}</div>`
}
function medidor(){
 return `<div class="medidor" aria-label="Talla en centímetros">${tallas.map(t=>`<button data-accion="medir" data-t="${t}" aria-pressed="${t===talla}">${t}</button>`).join('')}</div>`
}
function inicio(){
 if(ruta==='a')return `<section><div class="titulo"><h1>Pares de la tienda</h1><a href="#catalogo">Ver catálogo ↗</a></div>${mosaico(pares,true)}</section><div class="cierre">${img('m')}<div><small>En la tienda</small><h2>Mazatlán, Sinaloa</h2><p>Del exhibidor a tu bolsa. Elige cómo recibir tu par.</p><button data-accion="ayuda">Ver opciones de entrega ↗</button></div></div>`
 if(ruta==='b')return `<section class="edicion"><div class="titulo"><h1>Blanco y negro</h1>${link('catalogo','Explorar calzado')}</div>
 <div class="serie"><a href="#pieza-j">${img('j')}<span>Jordan 1 ↗ <b>${dinero(por("j").precio)}</b></span></a><figure>${img('m')}<figcaption>Inspiración · Mazatlán</figcaption></figure><a href="#pieza-v">${img('v')}<span>VEJA Campo ↗ <b>${dinero(por("v").precio)}</b></span></a></div>
 <p>Un estampado en la espalda, dos formas de llevar el contraste en los pies. La playera es una referencia de estilo. Elige uno de los pares de la selección.</p></section>
 <section><div class="titulo"><h2>Fuera del blanco y negro</h2></div><a class="azul" href="#pieza-y">${img('y')}<b>Yeezy Slide · Azul ↗<br>${dinero(por("y").precio)}</b></a></section>`
 return `<section class="mesa"><div class="titulo"><h1>¿Qué talla usas?</h1><a href="#catalogo">Todos los pares ↗</a></div>
 <p>Elige una talla en centímetros para comparar dos pares disponibles.</p>${medidor()}<div id="duo">${comparacion()}</div></section>`
}
function candidatos(){return pares.filter(p=>!talla||disponible(p,talla))}
function comparacion(){
 const list=candidatos()
 duo=[...new Set([...duo.filter(id=>list.includes(por(id))),...list.map(p=>p.id)])].slice(0,2)
 return `<div class="linea"><p role="status">${list.length} opciones ${talla?'en '+talla+' cm':'· Todas las tallas'}</p>${talla?'<button data-accion="quitarTalla">Todas las tallas</button>':''}</div>
 <div class="pares">${duo.map((id,i)=>{
 const p=por(id)
 return `<div><label>${i?'Segundo':'Primer'} par<select data-lado="${i}">${list.map(x=>`<option value="${x.id}" ${id===x.id?'selected':''} ${x.id===duo[1-i]?'disabled':''}>${x.id==='j'?'Jordan 1':nombre(x)}</option>`).join('')}</select></label>
 <a class="producto" href="#pieza-${id}">${img(id)}<h3>${nombre(p)}</h3></a><p>${p.color}</p><b>${dinero(p.precio)}</b>${link('pieza-'+id,'Ver '+(id==='j'?'Jordan 1':nombre(p))+(talla?' · '+talla+' cm':''))}</div>`
 }).join('')}</div>${duo.length===2?`<p class="diferencia">Diferencia de precio <strong>${dinero(Math.abs(por(duo[0]).precio-por(duo[1]).precio))}</strong></p>`:''}${!list.length?'Sin pares en esta talla. Prueba otra.':'<p>Fotos a distinta escala.</p>'}`
}
function resultados(){
 const list=pares.filter(p=>(!filtro||(filtro==='Sandalias')===(p.id==='y'))&&(!talla||disponible(p,talla))&&normal(busca).split(/\s+/).every(x=>normal(nombre(p)+' '+p.color+' '+(p.id==='y'?'sandalias':'tenis')).includes(x)))
 if(!list.length)return '<h2>Sin resultados</h2><button class="cta" data-accion="reset">Ver todos los pares</button>'
 if(ruta==='c')return list.map(p=>`<details class="fila"><summary>${img(p.id)}<span>${nombre(p)}</span><b>${dinero(p.precio)}</b></summary><p>${p.descripcion}</p>${link('pieza-'+p.id,'Ver detalles y tallas')}</details>`).join('')
 return mosaico(list,ruta==='a')
}
function catalogo(){
 main.innerHTML=`<section class="catalogo"><h1>${ruta==='b'?'Calzado':ruta==='c'?'Índice de pares':'Catálogo'}</h1><div class="filtros">
 <input type="search" aria-label="Buscar modelo, marca o color" placeholder="Buscar modelo, marca o color">
 <select id="categoria" aria-label="Categoría"><option value="">Categoría</option><option>Tenis</option><option>Sandalias</option></select>
 <select id="medida" aria-label="Talla"><option value="">Talla MX</option>${tallas.map(x=>`<option value="${x}">${x} cm</option>`).join('')}</select>
 <button data-accion="reset">Limpiar</button></div>
 <div id="resultados" aria-live="polite">${resultados()}</div></section>`
 $('input').value=busca;$('#categoria').value=filtro;$('#medida').value=talla||''
 const actualizar=()=>$('#resultados').innerHTML=resultados()
 $('input').oninput=e=>{busca=e.target.value;actualizar()}
 $('#categoria').onchange=e=>{filtro=e.target.value;actualizar()}
 $('#medida').onchange=e=>{talla=+e.target.value;actualizar()}
}
function preparar(p){par=p;seleccion=talla&&disponible(p,talla)?talla:0}
function producto(p){
 preparar(p)
 return `<section class="detalle"><button class="volver" data-accion="volver">← Volver</button><div class="pieza">
 <div class="galeria"><button aria-label="Ampliar fotografía" data-accion="ampliar">${img(p.id)}<span>Ampliar ＋</span></button><small>Foto de Sneakerwolf · ${p.fecha}</small></div>
 <div class="datos"><small>${p.marca}</small><h1>${p.nombre}</h1>
 <div class="linea"><span>${p.color}</span><strong>${dinero(p.precio)}</strong></div>${elegir(p)}
 <p>${p.descripcion}</p><details><summary>Entrega y recogida</summary><p>Recogida local sin costo. Envío normal de $149 MXN, gratis desde $2,500 MXN. Condiciones simuladas.</p></details>
 </div></div><h2>Otros pares</h2>${mosaico(pares.filter(x=>x!==p),false)}</section>`
}
function bolsa(revisar){
 const lineas=Object.entries(estado.bolsa)
 const subtotal=tienda.total(estado.bolsa),porte=envio(subtotal,metodo)
 revision=[crypto.randomUUID(),estado.revision,subtotal+porte,metodo]
 return `<section class="pedido"><h1>${revisar?'Revisa tu pedido':'Tu bolsa'}</h1>${!lineas.length?'<p>Tu bolsa está vacía.</p>':`<div class="columnas"><div>
 ${lineas.map(([k,n])=>{
 const {p,t}=indice[k]
 return `<div class="lineaBolsa"><a href="#pieza-${p.id}">${img(p.id)}</a><div><h3>${nombre(p)}</h3><p>${p.color} · ${t} cm</p>${n} × ${dinero(p.precio)}
 ${revisar?'':`<div class="unidades"><button aria-label="Reducir cantidad" data-accion="menos" data-sku="${k}" ${n===1?'disabled':''}>−</button><b>${n}</b><button aria-label="Aumentar cantidad" data-accion="mas" data-sku="${k}" ${n>=estado.stock[k]?'disabled':''}>＋</button><button data-accion="quitar" data-sku="${k}">Quitar</button></div>`}</div></div>`
 }).join('')}</div><aside>
 ${revisar?`<b>${modos[metodo]}</b><p>Invitado de prueba · Pago simulado</p>`:`<label>Entrega de prueba<select id="metodo">${Object.entries(modos).map(([k,v])=>`<option value="${k}" ${metodo===k?'selected':''}>${v}</option>`).join('')}</select></label>`}
 <p class="linea">Subtotal <span>${dinero(subtotal)}</span></p><p class="linea">Entrega <span>${dinero(porte)}</span></p>
 <div class="linea total">Total <strong>${dinero(subtotal+porte)}</strong></div>
 ${revisar?'<button class="cta" data-accion="confirmar">Confirmar simulación</button><a href="#bolsa">Editar bolsa</a>':link('revision','Revisar pedido')}
 <p>Sin cargos ni entregas reales.</p></aside></div>`}<a class="seguir" href="#catalogo">Seguir comprando ↗</a></section>`
}
function mostrar(){
 const r=url();cabecera()
 if(r==='catalogo'||r==='buscar')catalogo()
 else if(/^pieza-[jvy]$/.test(r))main.innerHTML=producto(por(r.at(-1)))
 else if(r==='bolsa'||r==='revision')main.innerHTML=bolsa(r==='revision')
 else if(r==='listo'&&estado.pedidos.length){
 const ultimo=estado.pedidos[0]
 main.innerHTML=`<section><h1>Compra simulada completa</h1><p>${modos[ultimo.metodo]} · ${dinero(ultimo.importe)}</p><p>Sin cobro ni envío real.</p>${link('catalogo','Seguir comprando')}</section>`
 }else main.innerHTML=inicio()
 document.title=(main.querySelector('h1')?.textContent||'Tienda')+' · Sneakerwolf'
}
function abrir(titulo,contenido){
 dlg.setAttribute('aria-label',titulo)
 dlg.innerHTML='<button data-accion="cerrar" aria-label="Cerrar" class="cerrar">Cerrar ×</button>'+contenido
 dlg.showModal()
}
function cerrar(){dlg.close();dlg.innerHTML=''}
dlg.oncancel=e=>{e.preventDefault();cerrar()}
function cambiarDuo(){$('#duo').innerHTML=comparacion()}
document.onchange=e=>{
 const i=e.target.dataset.lado
 if(i!==undefined){duo[i]=e.target.value;cambiarDuo();$('[data-lado="'+i+'"]').focus({preventScroll:true})}
 if(e.target.id==='metodo'){metodo=e.target.value;mostrar();$('#metodo').focus({preventScroll:true})}
}
async function accion(b){
 const {accion:a,id,t,sku}=b.dataset
 if(a==='cerrar')cerrar()
 if(a==='ayuda'){
 const texto='<h2>Tallas y entregas</h2><p>Medidas MX en centímetros. Precios, existencias y entregas son de prueba. No hay cobros ni pedidos reales.</p><p>Recogida en Mazatlán sin costo. Envío nacional de $149 MXN, gratis desde $2,500 MXN. Exprés por $249 MXN.</p><p>Fotos del archivo de @sneakerwolf_mzt. Para confirmar disponibilidad actual, consulta a la tienda.</p>'
 if(dlg.open){if(!$('.guia'))dlg.insertAdjacentHTML('beforeend','<div tabindex="-1" class="guia">'+texto+'</div>');$('.guia').focus()}
 else abrir('Ayuda',texto)
 }
 if(a==='volver'){if(history.state?.desde)history.back();else location.hash='catalogo'}
 if(a==='reset'){talla=0;filtro=busca='';catalogo();$('input').focus()}
 if(a==='medir'||a==='quitarTalla'){
 talla=a==='medir'?+t:0
 document.querySelectorAll('.medidor button').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.t===talla))
 cambiarDuo();if(!talla)$('.medidor button').focus({preventScroll:true})
 }
 if(a==='rapido'){
 preparar(por(id))
 abrir(nombre(par),`<div class="rapida">${img(id)}<h2>${nombre(par)}</h2><b>${dinero(par.precio)}</b>${elegir(par)}<a href="#pieza-${id}">Ver ficha ↗</a></div>`)
 }
 if(a==='ampliar'){
 abrir('Fotografía de '+nombre(par),'<div class="zoom" tabindex="0">'+img(par.id)+'</div>')
 const z=$('.zoom');z.scrollLeft=(z.scrollWidth-z.clientWidth)/2;z.scrollTop=(z.scrollHeight-z.clientHeight)/2;z.focus()
 }
 if(a==='talla'){
 seleccion=disponible(par,+t)?+t:0
 const caja=b.closest('.elegir')
 caja.querySelectorAll('[data-t]').forEach(x=>x.setAttribute('aria-pressed',x===b&&!!seleccion))
 caja.querySelector('.stock').textContent=seleccion?'Talla elegida · '+t+' cm':'Talla agotada o ya en tu bolsa. Prueba otra talla.'
 }
 if(a==='agregar'&&!seleccion){b.closest('.elegir').querySelector('.stock').textContent='Elige una talla disponible.';return}
 if(ocupado||!['mas','menos','quitar','agregar','confirmar'].includes(a))return
 ocupado=true
 try{
 if(a==='confirmar'){
 estado=(await tienda.confirmar(...revision)).estado;location.hash='listo'
 }else{
 estado=(await tienda.cambiar(sku||par.id+seleccion,a==='quitar'?'quitar':a==='menos'?-1:1)).estado
 if(a==='agregar'){
 if(dlg.open){
  cerrar();cabecera()
  abrir('Bolsa de compra',`<div class="rapida"><small>Agregado a tu bolsa</small>${img(par.id)}<h2>${nombre(par)}</h2><p>${par.color} · ${seleccion} cm</p><div class="linea">Subtotal de la bolsa <strong>${dinero(tienda.total(estado.bolsa))}</strong></div>${link('bolsa','Ver bolsa')}<button data-accion="cerrar">Seguir explorando</button></div>`)
 }else location.hash='bolsa'
 }
 else{mostrar();($('[data-sku="'+sku+'"]:not(:disabled)')||main).focus({preventScroll:true})}
 }
 }catch(e){
 if(dlg.open)cerrar()
 estado=(await tienda.leer()).estado;mostrar();aviso(e.message)
 }finally{ocupado=false}
}
const posiciones={}
document.onclick=e=>{
 const b=e.target.closest('button[data-accion]')
 if(b)return accion(b)
 const a=e.target.closest('a')
 if(!a)return
 if(a.id==='salto'){e.preventDefault();main.focus();return}
 if(dlg.open){e.preventDefault();const h=a.hash;cerrar();location.hash=h;return}
 if(a.hash==='#catalogo'||a.hash==='#buscar'){filtro=busca='';if(ruta!=='c'||a.hash==='#buscar')talla=0}
 if(a.hash&&a.hash===location.hash){e.preventDefault();navegar()}
}
async function navegar(){
 const r=url()
 if(dlg.open)cerrar()
 if(origen)posiciones[origen]=scrollY
 if(r.startsWith('pieza-')&&origen&&!history.state)history.replaceState({desde:origen},'',location.href)
 const volver=origen.startsWith('pieza-')&&['inicio','catalogo','buscar'].includes(r)
 estado=(await tienda.leer()).estado
 if(r!==url())return
 mostrar();main.focus({preventScroll:true});scrollTo(0,volver?posiciones[r]||0:0)
 if(r==='buscar'&&!volver)$('input').focus({preventScroll:true})
 origen=r
}
document.addEventListener('error',e=>{
 if(e.target instanceof HTMLImageElement){const s=document.createElement('span');s.className='ausente';s.textContent='Imagen no disponible · '+e.target.alt;e.target.replaceWith(s)}
},true)
history.scrollRestoration='manual'
tienda.abrir().then(()=>{window.onhashchange=navegar;return navegar()}).catch(()=>{main.textContent='Activa el almacenamiento local para explorar la tienda.'})
