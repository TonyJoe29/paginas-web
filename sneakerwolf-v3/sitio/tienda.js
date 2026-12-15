'use strict'
const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog')

const por=id=>pares.find(p=>p.id===id)
const dinero=n=>'$'+(n/100).toLocaleString('es-MX')+' MXN'
const envio=(n,m)=>m==='local'?0:m==='expres'?24900:m==='normal'?(n>=250000?0:14900):NaN
const modos={local:'Recoger en Mazatlán · 1–2 días hábiles',normal:'Nacional · 3–6 días hábiles',expres:'Exprés · 1–3 días hábiles'}
const url=()=>location.hash.slice(1)||'inicio'
const normal=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
const nombre=p=>p.id==='j'?p.nombre:p.marca+' '+p.nombre
const img=(id,n=0,lazy=false)=>`<img class="foto" ${lazy?'loading="lazy"':''} width="640" height="640" src="medios/${id}${n||""}.jpg" alt="${id==='m'?'Playera blanca con letras negras, vista de espaldas en la tienda':nombre(por(id))+' · '+por(id).color}">`
const link=(u,t)=>`<a class="cta" href="#${u}">${t} <span aria-hidden="true">↗</span></a>`
const muestrario=()=>`<div class="nota">Archivo de tienda · Precios y stock simulados</div>`
const logo='<a href="#inicio" class="firma"><img src="medios/perfil.jpg" width="75" height="75" alt="Sneakerwolf MZT · Inicio"></a>'
let estado,talla=0,seleccion=0,filtro='',busca='',metodo='normal',par,revision,origen='',timer,ocupado=false,orden='',color='',marca=''
const unidad=t=>Number(t)?t+" cm":t
const disponible=(p,t)=>estado.stock[p.id+t]>(estado.bolsa[p.id+t]||0)
function aviso(t){
 $('#mensaje').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#mensaje').textContent='',4000)
}
function cabecera(){
 const total=Object.values(estado.bolsa).reduce((a,x)=>a+x,0)
 $('header').innerHTML=`${muestrario()}<div class="nav">${logo}<nav><a href="#catalogo">Catálogo</a><a class="amplio" href="#tienda">Tienda</a><a class="amplio" href="#pedidos">Mis pedidos</a></nav><div class="util"><a href="#buscar" aria-label="Buscar"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l7 7"/></svg><span class="amplio">Buscar</span></a><a href="#bolsa">Bolsa (${total})</a></div></div>`
}
function selector(p){
 return `<div class="tallas">${p.tallas.map(t=>`<button data-accion="talla" data-t="${t}" aria-pressed="${seleccion==t}" aria-disabled="${!disponible(p,t)}">${t}</button>`).join('')}</div>`
}
function elegir(p){
 return `<div class="elegir"><div class="linea"><b>${p.categoria==="Tenis"||p.categoria==="Sandalias"?"Talla MX en cm":"Talla"}</b><button data-accion="ayuda">Guía de tallas</button></div>${selector(p)}
 <p class="stock" role="status">${seleccion?'Talla elegida · '+unidad(seleccion):'Las tallas tachadas no están disponibles.'}</p>
 <button data-accion="agregar" class="cta">Agregar a la bolsa <span>＋</span></button></div>`
}
function fichaCorta(p,rapido=false){
 return `<article><a class="producto" href="#pieza-${p.id}">${img(p.id,["j","v","y"].includes(p.id)?"hd":0,true)}<div class="info"><h3>${nombre(p)}</h3><div>${p.color}</div><strong>${p.archivo?(p.id==="rt"?"Solo archivo":"Vendido · Archivo"):dinero(p.precio)}</strong></div></a>
 ${rapido&&!p.archivo?`<button class="rapido" data-accion="rapido" data-id="${p.id}">Elegir talla <span>＋</span></button>`:''}</article>`
}
function mosaico(lista,rapido){
 return `<div class="mosaico">${lista.map(p=>fichaCorta(p,rapido)).join('')}</div>`
}
function protagonista(id){
 const p=por(id)
 return `<div class="destacado"><a href="#pieza-${id}">${img(id)}<span>${nombre(p)} ↗</span><b>${dinero(p.precio)}</b></a>
 <button class="directa" data-accion="rapido" data-id="${id}" aria-label="Elegir talla de ${nombre(p)}">＋ Talla</button></div>`
}
function inicio(){
 return `<section class="edicion">
 <div class="titulo"><h1>Blanco y negro</h1>${link('catalogo','Explorar catálogo')}</div>
 <div class="serie">${protagonista('j')}<figure>${img('m')}<figcaption>Inspiración · Mazatlán, Sinaloa</figcaption></figure>${protagonista('v')}</div>
 <p>Una playera gráfica y dos propuestas para combinarla. Elige el par que va contigo.</p></section>
 <section class="seleccion"><div class="titulo"><h2>Para combinar</h2><a href="#catalogo">Ver todo ↗</a></div>${mosaico(["ca","cl","e"].map(por),true)}</section>
 <section class="contraste"><div><small>Sandalias · Yeezy</small><h2>Un toque de azul</h2><p>Un perfil limpio y una suela marcada. La Slide cambia el ritmo del conjunto.</p><strong>${dinero(por('y').precio)}</strong>
 <button class="cta" data-accion="rapido" data-id="y">Elegir talla <span>＋</span></button><a href="#pieza-y">Ver Yeezy Slide ↗</a></div>
 <a href="#pieza-y">${img('y')}</a></section>
 <div class="servicios"><a href="#tienda">Recoge en Mazatlán ↗</a><button data-accion="ayuda">Envío nacional gratis desde $2,500 MXN ↗</button></div>`
}
function limpiarFiltros(){talla=0;filtro=busca=color=marca=orden=''}
function resultados(){
 const list=pares.filter(p=>(!color||p.color===color)&&(!marca||p.marca===marca)&&(!filtro||filtro===p.categoria)&&(!talla||disponible(p,talla))&&normal(busca).split(/\s+/).every(x=>normal(nombre(p)+' '+p.color+' '+p.categoria+' '+p.marca).includes(x)))
 if(!list.length)return '<h2>Sin resultados</h2><button class="cta" data-accion="reset">Ver todo</button>'
 list.sort((a,b)=>Number(a.archivo)-Number(b.archivo)||(orden?(a.precio-b.precio)*(orden==='menor'?1:-1):0))
 return mosaico(list,true)
}
function catalogo(){
 main.innerHTML=`<section class="catalogo"><h1>${url()==='buscar'?'Buscar':'Catálogo'}</h1><div class="filtros">
 <input type="search" aria-label="Buscar modelo, marca o color" placeholder="Buscar modelo, marca o color">
 <select id="categoria" aria-label="Categoría"><option value="">Categoría</option>${categorias.map(c=>`<option>${c}</option>`).join("")}</select>
 <select id="medida" aria-label="Talla"><option value="">Talla</option>${tallas.map(x=>`<option value="${x}">${unidad(x)}</option>`).join('')}</select>
 <details class="extras" ${color||marca||orden?"open":""}><summary>Más filtros y orden</summary><select id="color" aria-label="Color"><option value="">Color</option>${[...new Set(pares.map(p=>p.color))].map(c=>`<option>${c}</option>`).join('')}</select>
 <select id="marca" aria-label="Marca"><option value="">Marca</option>${[...new Set(pares.map(p=>p.marca))].map(c=>`<option>${c}</option>`).join('')}</select>
 <select id="orden" aria-label="Orden de precio"><option value="">Precio</option><option value="menor">Menor precio</option><option value="mayor">Mayor precio</option></select></details>
 <button data-accion="reset">Limpiar</button></div>
 <div id="resultados" aria-live="polite">${resultados()}</div></section>`
 $('input').value=busca;$('#categoria').value=filtro;$('#medida').value=talla||''
 const actualizar=()=>$('#resultados').innerHTML=resultados()
 $('#orden').value=orden;$('#marca').value=marca;$('#color').value=color
 $('#orden').onchange=e=>{orden=e.target.value;actualizar()}
 $('#marca').onchange=e=>{marca=e.target.value;actualizar()}
 $('#color').onchange=e=>{color=e.target.value;actualizar()}
 $('input').oninput=e=>{busca=e.target.value;actualizar()}
 $('#categoria').onchange=e=>{filtro=e.target.value;actualizar()}
 $('#medida').onchange=e=>{talla=e.target.value;actualizar()}
}
function preparar(p){par=p;seleccion=talla&&disponible(p,talla)?talla:0}
function producto(p){
 preparar(p)
 return `<section class="detalle"><button class="volver" data-accion="volver">← Volver</button><div class="pieza">
 <div class="galeria"><button aria-label="Ampliar fotografía" data-accion="ampliar">${img(p.id,["j","v","y"].includes(p.id)?"hd":0)}<span>Ampliar ＋</span></button>${p.vistas>1?`<div class="vistas">${Array.from({length:p.vistas},(_,i)=>`<button data-accion="vista" data-n="${i}" aria-label="Vista ${i+1}" aria-pressed="${!i}">${img(p.id,i||(["j","v","y"].includes(p.id)?"hd":0))}</button>`).join("")}</div>`:""}<small>Sneakerwolf · ${p.fecha}</small></div>
 <div class="datos"><small>${p.marca}</small><h1>${p.nombre}</h1>
 <div class="linea"><span>${p.color}</span><strong>${p.archivo?(p.id==="rt"?"Solo archivo":"Vendido · Archivo"):dinero(p.precio)}</strong></div>${p.archivo?(p.id==="rt"?"":"<p>La tienda marcó esta pieza como vendida. Se conserva como referencia.</p>"):elegir(p)}
 <p>${p.descripcion}</p><details><summary>Entrega y recogida</summary><p>Recogida local sin costo. Envío normal de $149 MXN, gratis desde $2,500 MXN. Condiciones simuladas.</p></details>
 </div></div><h2>También te puede gustar</h2>${mosaico(pares.filter(x=>x!==p&&!x.archivo).sort((a,b)=>Number(b.categoria===p.categoria)-Number(a.categoria===p.categoria)).slice(0,3),true)}</section>`
}
function bolsa(revisar){
 const lineas=Object.entries(estado.bolsa)
 const subtotal=tienda.total(estado.bolsa),porte=envio(subtotal,metodo)
 revision=[crypto.randomUUID(),estado.revision,subtotal+porte,metodo]
 return `<section class="pedido"><h1>${revisar?'Revisa tu pedido':'Tu bolsa'}</h1>${!lineas.length?'<p>Tu bolsa está vacía.</p>':`<div class="columnas"><div>
 ${lineas.map(([k,n])=>{
 const {p,t}=indice[k]
 return `<div class="lineaBolsa"><a href="#pieza-${p.id}">${img(p.id)}</a><div><h3>${nombre(p)}</h3><p>${p.color} · ${unidad(t)}</p>${n} × ${dinero(p.precio)}
 ${revisar?'':`<div class="unidades"><button aria-label="Reducir cantidad" data-accion="menos" data-sku="${k}" ${n===1?'disabled':''}>−</button><b>${n}</b><button aria-label="Aumentar cantidad" data-accion="mas" data-sku="${k}" ${n>=estado.stock[k]?'disabled':''}>＋</button><button data-accion="quitar" data-sku="${k}">Quitar</button></div>`}</div></div>`
 }).join('')}</div><aside>
 ${revisar?`<b>${modos[metodo]}</b><p>Invitado de prueba · Mazatlán, México</p><label>Pago simulado<select id="pago"><option>Tarjeta</option><option>Transferencia</option></select></label>`:`<label>Entrega de prueba<select id="metodo">${Object.entries(modos).map(([k,v])=>`<option value="${k}" ${metodo===k?'selected':''}>${v}</option>`).join('')}</select></label>`}
 <p class="linea">Subtotal <span>${dinero(subtotal)}</span></p><p class="linea">Entrega <span>${dinero(porte)}</span></p>
 <div class="linea total">Total <strong>${dinero(subtotal+porte)}</strong></div>
 ${revisar?'<button class="cta" data-accion="confirmar">Confirmar simulación</button><a href="#bolsa">Editar bolsa</a>':link('revision','Revisar pedido')}
 <p>Sin cargos ni entregas reales.</p><button data-accion="ayuda">Envíos, cambios y devoluciones ↗</button></aside></div>`}<a class="seguir" href="#catalogo">Seguir comprando ↗</a></section>`
}
const politicas=`<h2>Tallas y entregas</h2><p>Calzado en centímetros MX. Ropa por talla de etiqueta. Los accesorios de talla única se indican en la ficha. Precios, tallas, existencias y entregas son de prueba. No hay cobros ni pedidos reales.</p>
 <h3>Recogida local</h3><p>Sin costo en Mazatlán. Preparación simulada en 1–2 días hábiles. Consulta el estado desde Mis pedidos.</p>
 <h3>Envío nacional</h3><p>Estándar de 3–6 días hábiles por $149 MXN, gratis desde $2,500 MXN. Exprés de 1–3 días hábiles por $249 MXN.</p>
 <h3>Cambios y devoluciones</h3><p>Propuesta para la demostración. Hasta 15 días naturales desde la recepción, sin uso y con etiquetas. Cambios sujetos a disponibilidad. Reembolso simulado al método elegido.</p>`
function historial(){
 return `<section class="historial"><h1>Mis pedidos</h1><p>Simulaciones guardadas en este navegador.</p>${estado.pedidos.map(p=>`<a href="#pedido-${p.id}">${p.id.slice(0,8)} · ${new Date(p.fecha).toLocaleDateString('es-MX')} · ${dinero(p.importe)} ↗</a>`).join('')||'<p>Aún no hay pedidos.</p>'}${link('catalogo','Ver catálogo')}</section>`
}
function recibo(p){
 if(!p)return historial()
 const fases=p.metodo==='local'?['Confirmado','En preparación','Listo para recoger','Recogido']:['Confirmado','En preparación','En camino','Entregado']
 return `<section class="historial"><small>Pedido ${p.id.slice(0,8)} · Sin cobro ni envío real</small><h1>Compra simulada</h1>
 <h2>${fases[p.paso]}</h2><p>${modos[p.metodo]} · ${p.pago} de prueba</p>
 ${p.lineas.map(({k,precio,n,modelo,t})=>`<div class="lineaBolsa">${indice[k]?img(indice[k].p.id):'<span></span>'}<div><b>${modelo||(indice[k]?nombre(indice[k].p):"Artículo de archivo")}</b><p>${unidad(t||indice[k]?.t||"—")} · ${n} × ${dinero(precio)}</p></div></div>`).join('')}
 <div class="linea">Entrega <b>${dinero(p.porte)}</b></div><div class="linea total">Total <strong>${dinero(p.importe)}</strong></div>
 ${p.paso<3?`<button class="cta" data-accion="paso" data-id="${p.id}">Simular siguiente estado →</button>`:'<p>Seguimiento completado.</p>'}
 <a href="#pedidos">Ver mis pedidos ↗</a></section>`
}
function mostrar(){
 const r=url();cabecera()
 if(r==='catalogo'||r==='buscar')catalogo()
 else if(r.startsWith('pieza-')&&por(r.slice(6)))main.innerHTML=producto(por(r.slice(6)))
 else if(r==='bolsa'||r==='revision')main.innerHTML=bolsa(r==='revision')
 else if(r==='pedidos')main.innerHTML=historial()
 else if(r.startsWith('pedido-'))main.innerHTML=recibo(estado.pedidos.find(p=>p.id===r.slice(7)))
 else if(r==='tienda')main.innerHTML=`<section class="historial"><h1>Sneakerwolf MZT</h1><h2>Mazatlán, Sinaloa</h2><img class="local" src="medios/local.jpg" alt="Exhibición de playeras y gorras de Sneakerwolf"><p>Instagram · <strong>@sneakerwolf_mzt</strong></p><p>Consulta con la tienda la dirección, los horarios y la disponibilidad actuales antes de visitar.</p>
 <p>Fotografías del archivo de Sneakerwolf. La playera blanca de portada es una referencia de estilo. Las fotos y los precios de esta demostración no acreditan inventario actual.</p>${politicas}${link('catalogo','Ver catálogo')}</section>`
 else main.innerHTML=inicio()
 document.title=(main.querySelector('h1')?.textContent||'Tienda')+' · Sneakerwolf'
}
function abrir(titulo,contenido){
 dlg.setAttribute('aria-label',titulo)
 dlg.innerHTML='<button data-accion="cerrar" aria-label="Cerrar" class="cerrar">Cerrar ×</button>'+contenido
 dlg.showModal()
}
let anterior
function cerrar(){if(anterior){[par,seleccion]=anterior;anterior=null}dlg.close();dlg.innerHTML=''}
dlg.oncancel=e=>{e.preventDefault();cerrar()}
document.onchange=e=>{
 if(e.target.id==='metodo'){metodo=e.target.value;mostrar();$('#metodo').focus({preventScroll:true})}
}
async function accion(b){
 const {accion:a,id,t,sku}=b.dataset
 if(a==='cerrar')cerrar()
 if(a==='ayuda'){
 const texto=politicas
 if(dlg.open){if(!$('.guia'))dlg.insertAdjacentHTML('beforeend','<div tabindex="-1" class="guia">'+texto+'</div>');$('.guia').focus()}
 else abrir('Ayuda',texto)
 }
 if(a==='volver'){if(history.state?.desde)history.back();else location.hash='catalogo'}
 if(a==='reset'){limpiarFiltros();catalogo();$('input').focus()}
 if(a==='paso'&&!ocupado){
   ocupado=true
   try{estado=(await tienda.avanzar(id)).estado;mostrar();main.focus()}finally{ocupado=false}
 }
 if(a==='rapido'){
 anterior=[par,seleccion];preparar(por(id))
 abrir(nombre(par),`<div class="rapida">${img(id)}<h2>${nombre(par)}</h2><b>${dinero(par.precio)}</b>${elegir(par)}<a href="#pieza-${id}">Ver ficha ↗</a></div>`)
 }
 if(a==='vista'){
  const boton=$('[data-accion=ampliar]')
  boton.dataset.n=b.dataset.n
  boton.firstElementChild.outerHTML=img(par.id,+b.dataset.n||(["j","v","y"].includes(par.id)?"hd":0))
  document.querySelectorAll('.vistas button').forEach(x=>x.setAttribute('aria-pressed',x===b))
 }
 if(a==='ampliar'){
 abrir('Fotografía de '+nombre(par),'<div class="zoom" tabindex="0">'+img(par.id,+b.dataset.n||(["j","v","y"].includes(par.id)?"hd":0))+'</div>')
 const z=$('.zoom');z.scrollLeft=(z.scrollWidth-z.clientWidth)/2;z.scrollTop=(z.scrollHeight-z.clientHeight)/2;z.focus()
 }
 if(a==='talla'){
 seleccion=disponible(par,t)?t:0
 const caja=b.closest('.elegir')
 caja.querySelectorAll('[data-t]').forEach(x=>x.setAttribute('aria-pressed',x===b&&!!seleccion))
 caja.querySelector('.stock').textContent=seleccion?'Talla elegida · '+unidad(t):'Talla agotada o ya en tu bolsa. Prueba otra talla.'
 }
 if(a==='agregar'&&!seleccion){b.closest('.elegir').querySelector('.stock').textContent='Elige una talla disponible.';return}
 if(ocupado||!['mas','menos','quitar','agregar','confirmar'].includes(a))return
 ocupado=true
 try{
 if(a==='confirmar'){
 const result=await tienda.confirmar(...revision,$('#pago').value)
 estado=result.estado;location.replace('#pedido-'+result.pedido.id)
 }else{
 estado=(await tienda.cambiar(sku||par.id+seleccion,a==='quitar'?'quitar':a==='menos'?-1:1,estado.revision)).estado
 if(a==='agregar'){
 if(dlg.open){
  const elegido=par,medida=seleccion;cerrar();cabecera();if(url().startsWith("pieza-"))mostrar()
  abrir('Bolsa de compra',`<div class="rapida"><small>Agregado a tu bolsa</small>${img(elegido.id)}<h2>${nombre(elegido)}</h2><p>${elegido.color} · ${unidad(medida)}</p><div class="linea">Subtotal de la bolsa <strong>${dinero(tienda.total(estado.bolsa))}</strong></div>${link('bolsa','Ver bolsa')}<button data-accion="cerrar">Seguir explorando</button></div>`)
 }else location.hash='bolsa'
 }
 else{mostrar();($('[data-sku="'+sku+'"]:not(:disabled)')||main).focus({preventScroll:true})}
 }
 }catch(e){
 if(dlg.open)cerrar()
 estado=(await tienda.leer()).estado;if(a==='confirmar')location.hash='bolsa';else mostrar();aviso(e.message)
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
 if(a.hash==='#catalogo'||a.hash==='#buscar'){limpiarFiltros()}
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
 mostrar();if(origen)main.focus({preventScroll:true});scrollTo(0,volver?posiciones[r]||0:0)
 if(r==='buscar'&&!volver)$('input').focus({preventScroll:true})
 origen=r
}
document.addEventListener('error',e=>{
 if(e.target instanceof HTMLImageElement){const s=document.createElement('span');s.className='ausente';s.textContent='Imagen no disponible · '+e.target.alt;e.target.replaceWith(s)}
},true)
history.scrollRestoration='manual'
tienda.abrir().then(()=>{window.onhashchange=navegar;return navegar()}).catch(()=>{main.textContent='Activa el almacenamiento local para explorar la tienda.'})
