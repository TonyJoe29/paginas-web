'use strict'
const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog')
const icon=(type)=>{
 const path={buscar:'M16 16l6 6 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',bolsa:'M4 7h16l1 15H3L4 7 M8 9V5a4 4 0 0 1 8 0v4',menu:'M2 6h20M2 12h20M2 18h20',flecha:'M2 12h20M14 4l8 8-8 8',cerrar:'M4 4l16 16M20 4L4 20',giro:'M20 11c4 2 1 7-8 7s-12-5-8-7M9 14l4 4-4 4M6 5l6-3 6 3v6l-6 3-6-3zM6 5l6 3 6-3M12 8v6'}[type]
 return `<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`
}
const logo='<a href="#inicio" class="logo">Sneakerwolf</a>'
const enlaces=`<a href="#catalogo">Todo</a><a href="#lista-Novedades">Novedades</a><a href="#lista-Tenis">Tenis</a><a href="#lista-Ropa">Ropa</a><a href="#lista-Accesorios">Accesorios</a><a href="#conjuntos">Conjuntos</a>`
const pie=`<div>${logo}<p>Mazatlán, Sinaloa · México</p></div><div><a href="#ayuda">Ayuda y tallas</a><a href="#historial">Mis pedidos de prueba</a><a href="#creditos">Fotos y créditos</a></div><small>Tienda de demostración. Precios y existencias simulados. Sin cobros ni envíos.</small>`
const cta=(h,t)=>`<a class="cta" href="#${h}">${t}${icon('flecha')}</a>`
const acceso=(n,t)=>`<a class="inline" href="#${n}">${t} ↗</a>`
const totalUnidades=()=>Object.values(estado.bolsa).reduce((n,s)=>n+s,0)
let estado,actual,seleccion,revision,limpiar,comparar=[],tiempo,ocupado=false,anterior=''
let filtros={}
const escapeHtml=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const ruta=()=>location.hash.slice(1)||'inicio'
function aviso(t){
 $('#aviso').textContent=t
 clearTimeout(tiempo);tiempo=setTimeout(()=>$('#aviso').textContent='',3800)
}
function cabecera(){
 $('header').innerHTML=`<div class="barra"><span>Mazatlán, MX</span><a href="#ayuda">Venta simulada · Sin cobros ni envíos</a></div>
 <div class="nav"><button class="menu" aria-label="Menú" data-act="menu">${icon('menu')}</button>${logo}<nav>${enlaces}</nav>
 <a href="#buscar" aria-label="Buscar" class="buscar">${icon('buscar')}<span>Buscar</span></a>
 <a href="#bolsa" aria-label="Bolsa (${totalUnidades()})">${icon('bolsa')}<span>Bolsa</span> (${totalUnidades()})</a></div>`
}
function foto(p,c=0,v=0,lazy=true){
 const n=p.id-5
 const file=p.id===0?acabados[c]+v:p.id===1&&v?'a12':p.foto||(v?'reverso':'ropa')
 return `<div class="foto ${n>=0?'ropa tile'+n:''} ${v&&p.id>1&&p.id<5?'detalle':''}"><img ${lazy?'loading="lazy"':''} src="medios/${file}.webp" alt="${p.nombre} en color ${p.colores[c]}${v&&p.id>=5?', reverso':v&&p.id>1?', detalle':''}"></div>`
}
function tarjeta(p,c=0,comparables=false){
 const agotado=!p.variantes.some(v=>v.c===c&&estado.stock[v.sku])
 return `<article><a class="item" href="#par-${p.id}-${c}">${foto(p,c)}
 ${!p.id?'<span class="tag">Vista 3D</span>':''}
 <div class="ficha"><small>${p.marca}</small><h3>${p.nombre}</h3><span>${p.colores[c]}${p.colores.length>1?' +2':''}</span><b>${agotado?'Agotado · ':''}${pesos(p.precio)}</b></div></a>
 ${comparables?`<button class="comparar" data-act="comparar" data-val="${p.id}-${c}" aria-pressed="${comparar.includes(p.id+'-'+c)}">${comparar.includes(p.id+'-'+c)?'✓ En comparación':'+ Comparar'}</button>`:''}</article>`
}
const grupo=ids=>`<div class="grid">${ids.map(id=>tarjeta(catalogo[id])).join('')}</div>`
function inicio(){
 return `<div class="hero"><img fetchpriority="high" src="medios/campana.webp" alt="Campaña de ficción. Chamarra Cancha y playera Sol junto al mar."><div>
 <small>Rotación local &nbsp; / &nbsp; Mazatlán</small><h1>En la<br><i>calle</i></h1>
 <p>De la cancha al malecón. Cortes amplios y azul de costa para salir en la tarde.</p>
 ${cta('lista-Cancha','Comprar la colección')}
 </div></div>
 <section><div class="line"><h2>Novedades</h2>${acceso('lista-Novedades','Ver todas')}</div>
 ${grupo([12,0,6,13])}</section>
 <div class="especial"><div><small>El par de hoy</small><h2>¿Qué par<br>sale hoy?</h2><p>Brisa · Tres colores · ${pesos(catalogo[0].precio)}</p>${cta('par-0-0','Ver el par en 3D')}</div>
 <a href="#par-0-0">${foto(catalogo[0],0,1)}</a></div>
 <section><div class="line"><h2>Tenis</h2>${acceso('lista-Tenis','Ver todos')}</div>${grupo([1,2,4,3])}</section>
 <div class="look"><img loading="lazy" src="medios/f3.webp" alt="Patineta y mezclilla sobre un muro de ladrillo"><div><small>Inspiración de calle</small><h2>Dos formas de llevarlos</h2>${cta('conjuntos','Armar mi conjunto')}</div></div>`
}
function conjuntos(){
 return `<section><small>Comunidad · Inspiración editorial</small><h1>Del día a la noche</h1><p>Dos propuestas para combinar. Las imágenes son inspiración, sin atribuir compras a personas reales.</p>
 ${['De tarde','De noche'].map((x,i)=>`<div class="look"><img src="medios/${i?'f3':'campana'}.webp" alt="${i?'Patineta sobre ladrillo':'Campaña ficticia junto al mar'}"><div><h2>${x}</h2><p>${i?'Contraste en blanco y negro. Sudadera encima y pantalón cargo para cerrar el día.':'Playera amplia, bermuda y tenis de perfil bajo. La gorra le da el último toque.'}</p>${cta('lista-'+(i?'Noche':'Tarde'),'Elegir las piezas')}</div></div>`).join('')}</section>`
}
function options(arr,selected,label){
 return [label,...arr].map((x,i)=>`<option value="${i?x:''}" ${selected===x?'selected':''}>${x}</option>`).join('')
}
function listar(n){
 if(n&&![...tipos,'Ropa','Cancha','Tarde','Noche','Novedades'].includes(n))n=''
 const nombre=n==='Tarde'?'De tarde':n==='Noche'?'De noche':n
 const ids=Object.hasOwn(colecciones,nombre)?colecciones[nombre]:catalogo.filter(p=>!n||p.categoria===n||n==='Ropa'&&p.tipo>0&&p.tipo<6).map(p=>p.id)
 if(filtros.r!==ruta())filtros={r:ruta(),q:''}
 const variantes=ids.flatMap(id=>catalogo[id].variantes)
 const unicos=a=>[...new Set(a)]
 const listas={tipo:['Categoría',unicos(ids.map(i=>catalogo[i].categoria))],marca:['Marca',unicos(ids.map(i=>catalogo[i].marca))],talla:['Talla',unicos(variantes.map(v=>v.talla))],color:['Color',unicos(variantes.map(v=>v.tono))],precio:['Precio',['Hasta $999','$1,000 a $1,999','$2,000 o más']],orden:['Ordenar',['Menor precio','Mayor precio']]}
 main.innerHTML=`<section><div class="line"><h1>${ruta()==='buscar'?'Buscar':nombre||'Catálogo'}</h1>${n?acceso('catalogo','Todo el catálogo'):''}</div>
 <label class="search">${icon('buscar')}<input type="search" aria-label="Buscar productos" placeholder="Modelo, marca o color" value="${escapeHtml(filtros.q)}"></label>
 <details class="filtropanel" ${innerWidth>=761||Object.keys(filtros).length>2?'open':''}><summary>Filtrar y ordenar</summary><div class="filtros">${Object.entries(listas).map(([k,[l,a]])=>`<select data-f="${k}" aria-label="${l}">${options(a,filtros[k],l)}</select>`).join('')}
 <label><input type="checkbox" id="disponible" ${filtros.disponible?'checked':''}> En existencia</label><button data-act="reset">Limpiar</button></div></details>
 <div class="line"><p role="status" id="cuenta"></p><div id="compara"></div></div><div id="resultados"></div></section>`
 function buscar(){
  const f=filtros
  const lista=ids.flatMap(id=>{
   const p=catalogo[id]
   if(f.tipo&&f.tipo!==p.categoria||f.marca&&f.marca!==p.marca)return []
   const v=p.variantes.find(v=>(!f.talla||v.talla===f.talla)&&(!f.color||v.tono===f.color)&&
   (!(f.disponible||f.talla)||estado.stock[v.sku])&&
   (!f.precio||f.precio===(v.precio<100000?'Hasta $999':v.precio<200000?'$1,000 a $1,999':'$2,000 o más'))&&
   normal(f.q).split(/\s+/).every(w=>normal([p.nombre,p.marca,p.categoria,v.tono,p.id===0?'3D':''].join(' ')).includes(w)))
   return v?[v]:[]
  })
  if(f.orden)lista.sort((a,b)=>(a.precio-b.precio)*(f.orden==='Menor precio'?1:-1))
  $('#cuenta').textContent=lista.length+(lista.length===1?' artículo':' artículos')
  $('#resultados').innerHTML=lista.length?`<div class="grid">${lista.map(v=>tarjeta(catalogo[v.id],v.c,true)).join('')}</div>`:'<h2>Sin resultados</h2><p>Prueba otra talla o quita los filtros.</p><button class="cta" data-act="reset">Quitar filtros</button>'
  compararBarra()
 }
 $('.search input').oninput=e=>{filtros.q=e.target.value;buscar()}
 $('.filtros').onchange=e=>{const t=e.target;filtros[t.dataset.f||'disponible']=t.type==='checkbox'?t.checked:t.value;buscar()}
 buscar()
}
function compararBarra(){
 $('#compara').innerHTML=comparar.length?`<button data-act="verDos">Comparar (${comparar.length}/2)</button> · <button data-act="vaciar">Limpiar selección</button>`:''
}
function producto(p,c){
 actual=p;seleccion=null
 const agotado=!p.variantes.some(v=>v.c===c&&estado.stock[v.sku])
 const vistas=!p.id?['Perfil','Talón','Suela']:p.id===1?['Perfil','En contexto']:p.id>=5?['Frente','Reverso']:['Vista completa','Detalle']
 main.innerHTML=`<section><div class="line"><button data-act="volver">← Volver</button>${acceso('lista-'+p.categoria,p.categoria)}</div>
 <div class="producto"><div><button id="ampliar" aria-label="Ampliar imagen" data-act="zoom" data-val="0">${foto(p,c,0,false)}<span>Ampliar ＋</span></button>
 <div class="opciones">${vistas.map((x,i)=>`<button data-act="foto" data-val="${i}" aria-pressed="${!i}">${x}</button>`).join('')}
 ${!p.id?`<button data-act="giro" class="azul">${icon('giro')} Explorar en 3D</button>`:''}</div></div>
 <div><small>${p.marca} · ${p.marca==='Rotación local'?'Diseño de muestra':'Modelo de referencia'}</small><h1>${p.nombre}</h1>
 <div class="line"><b>${pesos(p.precio)}</b><button class="elegir" data-act="elegir">Elegir talla ↓</button></div>
 <fieldset><legend>Color</legend>${p.colores.map((x,i)=>`<button aria-pressed="${i===c}" data-act="color" data-val="${i}">${x}</button>`).join('')}</fieldset>
 <fieldset><legend>Talla ${p.tipo===0?'MX en cm':''}</legend>${p.variantes.filter(v=>v.c===c).map(v=>`<button data-act="talla" data-val="${v.sku}" aria-pressed="false" aria-disabled="${!estado.stock[v.sku]}">${v.talla}</button>`).join('')}</fieldset>
 <p id="stock" role="status">${agotado?'Agotado. Explora otros modelos o colores.':'Selecciona tu talla. Las tallas tachadas están agotadas.'}</p>
 <button id="add" class="cta" data-act="agregar" ${agotado?'disabled':''}>Agregar a la bolsa ${icon('flecha')}</button>
 <p>${p.detalle}</p><details><summary>Guía de tallas</summary>${guia}</details>
 <details><summary>Acerca de esta pieza</summary>${p.marca==='Rotación local'?p.id===0?'Modelo digital de Shopify con nombre y oferta ficticios. Las vistas proceden de la misma malla.':'Colección ficticia con imágenes generadas para la demostración.':'Fotografía de referencia. No acredita inventario o autenticidad de una unidad en tienda.'} Sin cobro ni entrega.</details></div></div>
 <h2>Completa el conjunto</h2>${grupo([...new Set([...(p.tipo?[0,1,6,13,17]:[12,6,13,17]),5])].filter(x=>x!==p.id).slice(0,4))}</section>`
}
const guia='Tenis en centímetros MX. Ropa en tallas chica, mediana, grande y extra grande. Accesorios en talla única. Medidas de demostración, sin equivalencias de fabricante.'
function resumen(lineas,importe,editar=false){
 return `<div>${lineas.map(({k,n,precio})=>{
 const v=indice[k],p=catalogo[v.id]
 return `<div class="fila"><a href="#par-${p.id}-${v.c}">${foto(p,v.c)}</a><div><h3>${p.nombre}</h3>${v.tono} · ${v.talla}${p.tipo===0?' cm':''}<p>${n} × ${pesos(precio)}</p>
 ${editar?`<div class="cantidad"><button data-act="menos" data-val="${k}" aria-label="Reducir ${p.nombre}" ${n<=1?'disabled':''}>−</button>${n}<button data-act="mas" data-val="${k}" aria-label="Aumentar ${p.nombre}" ${n>=estado.stock[k]?'disabled':''}>+</button><button data-act="quitar" data-val="${k}">Quitar</button></div>`:''}
 </div><strong>${pesos(precio*n)}</strong></div>`
 }).join('')}</div><aside><div class="line">Subtotal <b>${pesos(importe)}</b></div><div class="line">Envío simulado <b>$0 MXN</b></div><hr><div class="line">Total <strong>${pesos(importe)}</strong></div>`
}
function bolsa(revisar){
 const lineas=Object.entries(estado.bolsa).map(([k,n])=>({k,n,precio:indice[k].precio}))
 const importe=tienda.total(estado.bolsa)
 revision=[crypto.randomUUID(),estado.revision,importe]
 return `<section><h1>${revisar?'Revisa tu pedido':'Tu bolsa'}</h1>
 ${lineas.length?`<div class="compra">${resumen(lineas,importe,!revisar)}
 <p>Venta simulada. Sin cobros ni envíos.</p>
 ${revisar?'Invitado de prueba · Mazatlán, México<button data-act="confirmar" class="cta">Confirmar compra simulada</button><a href="#bolsa">Editar bolsa</a>':cta('revisar','Continuar compra')}
 </aside></div>`:'<p>Tu bolsa está vacía.</p>'}${acceso('catalogo','Seguir comprando')}</section>`
}
function pedidos(){
 return `<section><h1>Mis pedidos de prueba</h1>${estado.pedidos.map(p=>`<p>${new Date(p.fecha).toLocaleString('es-MX')} · ${acceso('pedido-'+p.id,'Pedido '+p.id.slice(0,8)+' · '+pesos(p.importe))}</p>`).join('')||'Todavía no hay pedidos en este navegador.'}</section>`
}
function recibo(id){
 const p=estado.pedidos.find(x=>x.id===id)
 return !p?pedidos():`<section><h1>Compra simulada completa</h1><p>Pedido ${p.id.slice(0,8)} · Sin cobro ni entrega. Tu comprobante se guarda en este navegador.</p><div class="compra">${resumen(p.lineas,p.importe)}${cta('historial','Mis pedidos')}</aside></div></section>`
}
function abrir(html,titulo){
 modal.setAttribute('aria-label',titulo)
 modal.innerHTML=`<button class="cerrar" data-act="cerrar" aria-label="Cerrar">${icon('cerrar')}</button>${html}`
 modal.showModal()
}
function cerrar(){
 limpiar?.();limpiar=null;modal.close();modal.innerHTML=''
}
modal.oncancel=e=>{e.preventDefault();cerrar()}
let carga
async function girar(c){
 abrir(`<h2>Brisa · ${actual.colores[c]}</h2><div id="escena">${foto(actual,c)}</div><p role="status">Preparando vista 3D…</p>`,'Explorar Brisa en 3D')
 const escena=$('#escena')
 try{
  carga??=new Promise((ok,fail)=>{
   const script=document.createElement('script');script.src='visor.js';script.onload=ok;script.onerror=fail;document.head.append(script)
  })
  await carga
  if(!escena.isConnected)return
  const canvas=document.createElement('canvas')
  canvas.width=960;canvas.height=720;canvas.tabIndex=0;canvas.setAttribute('aria-label','Arrastra o usa las flechas para girar el par')
  const motor=await visor(canvas,acabados[c])
  if(!escena.isConnected){motor.dispose();return}
  let a=-.45,b=.27,z=1,drag,frame
  const dibujar=()=>{b=Math.min(1.57,Math.max(-1.57,b));motor.draw(a,b,z)}
  function mover(x,y){
   a+=x;b+=y
   if(!frame)frame=requestAnimationFrame(()=>{frame=null;dibujar()})
  }
  limpiar=()=>{cancelAnimationFrame(frame);motor.dispose()}
  escena.replaceChildren(canvas)
  escena.nextElementSibling.textContent='Arrastra o usa las flechas para girar.'
  escena.insertAdjacentHTML('afterend','<div class="opciones">'+['Perfil','Punta','Talón','Suela','Acercar','Alejar'].map((t,i)=>`<button data-v="${i}">${t}</button>`).join('')+'</div>')
  escena.nextElementSibling.onclick=e=>{
   const i=Number(e.target.dataset.v)
   if(i<4){[a,b]=[[0,.14],[Math.PI/-2,0],[Math.PI/2,0],[0,-1.57]][i];z=1}
   else if(i===4||i===5)z=Math.max(.8,Math.min(1.8,z+(i===4?.2:-.2)))
   dibujar()
  }
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e}
  canvas.onlostpointercapture=()=>drag=null
  canvas.onpointermove=e=>{if(drag){mover((e.clientX-drag.clientX)*.012,(e.clientY-drag.clientY)*.012);drag=e}}
  canvas.onkeydown=e=>{
   const paso={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.2],ArrowDown:[0,.2]}[e.key]
   if(paso){e.preventDefault();mover(...paso)}
  }
  canvas.onwebglcontextlost=()=>{if(escena.isConnected){escena.innerHTML=foto(actual,c);escena.nextElementSibling.remove();modal.querySelector('p').textContent='Vista estática. El visor se interrumpió.'}}
  dibujar();canvas.focus()
 }catch{if(escena.isConnected)escena.nextElementSibling.textContent='Vista estática. El 3D no está disponible en este equipo.'}
}
const colorActual=()=>Number(ruta().split('-')[2])
function mostrar(){
 const r=ruta(),[tipo,n]=r.split('-')
 cabecera()
 if(['catalogo','lista','buscar'].includes(tipo))listar(n)
 else if(/^par-\d+-\d+$/.test(r)&&catalogo[n]?.colores[colorActual()])producto(catalogo[n],colorActual())
 else main.innerHTML=r==='inicio'?inicio().replaceAll('loading="lazy" src=', 'loading="lazy" data-src='):r==='bolsa'||r==='revisar'?bolsa(r==='revisar'):r==='historial'?pedidos():tipo==='pedido'?recibo(r.slice(7)):r==='conjuntos'?conjuntos():
 r==='ayuda'?`<section class="texto"><h1>Ayuda</h1><h2>¿Cómo compro?</h2><p>Elige tu color y talla. Revisa las piezas en la bolsa y confirma como invitado de prueba. No se solicitan datos ni se procesan pagos o envíos. Los precios e inventarios son ficticios.</p><h2>Tallas</h2><p>${guia}</p><h2>Mazatlán</h2><p>Consulta directamente con Sneakerwolf en Instagram, @sneakerwolf_mzt, para verificar disponibilidad, dirección y horarios. Esta demostración no envía mensajes.</p>${acceso('historial','Consultar mis pedidos de prueba')}</section>`:
 r==='creditos'?`<section class="texto"><h1>Créditos</h1><p>La campaña y las 16 piezas de Rotación local son imágenes de ficción generadas con IA. Las personas son ficticias.</p><p>Brisa es el nombre de demostración del modelo Materials Variants Shoe © Shopify 2021, CC BY 4.0. Fuente Khronos glTF Sample Assets. Malla reempaquetada, texturas comprimidas y vistas renderizadas.</p><a href="creditos.html">Fuentes y licencias de las fotografías y el modelo</a></section>`:inicio()
 if(ruta().startsWith('par-')&&$('.producto'))main.classList.add('es-ficha')
 else main.classList.remove('es-ficha')
 if(ruta()==='inicio'&&'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting){
    entry.target.src=entry.target.dataset.src
    observer.unobserve(entry.target)
   }
  },{rootMargin:'350px'})
  main.querySelectorAll('img[data-src]').forEach(i=>observer.observe(i))
 }
 document.title=($('main h1')?.innerText.replaceAll('\n',' ')||'Rotación local')+' · Sneakerwolf'
}
let posiciones={}
function navegar(){
 if(modal.open)cerrar()
 posiciones[anterior]=scrollY
 const volver=anterior.startsWith('par-')&&filtros.r===ruta()
 mostrar();main.focus({preventScroll:true})
 scrollTo(0,volver?posiciones[ruta()]||0:0)
 if(ruta()==='buscar'&&!volver)$('.search input').focus({preventScroll:true})
 anterior=ruta()
}
async function accion(b){
 const {act,val}=b.dataset
 if(act==='cerrar')cerrar()
 if(act==='menu')abrir(`<nav>${enlaces}<a href="#historial">Mis pedidos</a><a href="#ayuda">Ayuda</a></nav>`,'Menú')
 if(act==='volver'){
  if(history.state?.origen)history.back()
  else location.hash='catalogo'
 }
 if(act==='reset'){filtros={};mostrar();$('.search input').focus()}
 if(act==='comparar'){
  if(comparar.includes(val))comparar=comparar.filter(x=>x!==val)
  else if(comparar.length<2)comparar.push(val)
  else return aviso('Quita una selección para elegir otra.')
  b.setAttribute('aria-pressed',comparar.includes(val));b.textContent=comparar.includes(val)?'✓ En comparación':'+ Comparar'
  compararBarra();if(comparar.length===2)verDos()
 }
 if(act==='vaciar'){comparar=[];mostrar()}
 if(act==='verDos')verDos()
 if(act==='color'){
  history.replaceState(history.state,'','#par-'+actual.id+'-'+val);mostrar();$('.producto [data-act=color][aria-pressed=true]').focus({preventScroll:true})
 }
 if(act==='foto'){
  const target=$('#ampliar')
  target.dataset.val=val;target.querySelector('.foto').outerHTML=foto(actual,colorActual(),Number(val),false)
  document.querySelectorAll('[data-act=foto]').forEach(x=>x.setAttribute('aria-pressed',x===b))
 }
 if(act==='zoom'){
  abrir(`<div class="zoom" tabindex="0" aria-label="Imagen ampliada, desplázate para recorrerla">${foto(actual,colorActual(),Number(val),false)}</div>`,'Imagen ampliada')
  const z=$('.zoom')
  z.scrollLeft=(z.scrollWidth-z.clientWidth)/2;z.scrollTop=(z.scrollHeight-z.clientHeight)/2
  z.focus()
 }
 if(act==='giro')await girar(colorActual())
 if(act==='elegir'){const t=$('[data-act=talla]');t.scrollIntoView({block:'center'});t.focus({preventScroll:true})}
 if(act==='talla'){
  seleccion=estado.stock[val]?val:null
  document.querySelectorAll('[data-act=talla]').forEach(x=>x.setAttribute('aria-pressed',!!seleccion&&x===b))
  $('#stock').textContent=seleccion?estado.stock[val]+' disponibles · '+(estado.bolsa[val]||0)+' en tu bolsa':'Talla agotada. Prueba otra talla o color.'
 }
 if(act==='agregar'&&!seleccion){$('#stock').textContent='Elige una talla disponible para continuar.';$('.producto [data-act=talla]').focus();return}
 if(!['agregar','menos','mas','quitar','confirmar'].includes(act)||ocupado)return
 ocupado=true
 try{
  if(act==='confirmar'){
   const r=await tienda.confirmar(...revision);estado=r.estado;location.hash='pedido-'+r.pedido.id
  }else{
   const k=act==='agregar'?seleccion:val
   estado=(await tienda.cambiar(k,act==='menos'?-1:act==='quitar'?'quitar':1)).estado
  if(act==='agregar')location.hash='bolsa'
   else{mostrar();(main.querySelector('[data-act="'+(act==='mas'?'menos':'mas')+'"][data-val="'+k+'"]')||main).focus({preventScroll:true})}
  }
 }catch(e){
  estado=(await tienda.leer()).estado
  if(act==='confirmar')location.hash='bolsa'
  else mostrar()
  aviso(e.message)
 }finally{ocupado=false}
}
function verDos(){
 if(comparar.length<2)return aviso('Selecciona otro producto para comparar.')
 abrir(`<h2>Comparar</h2><p>Fotos a distinta escala.</p><div class="dos">${comparar.map(s=>{
  const [id,c]=s.split('-').map(Number),p=catalogo[id]
  return `<div>${tarjeta(p,c)}<p>${p.detalle}</p>Tallas disponibles · ${p.variantes.filter(v=>v.c===c&&estado.stock[v.sku]).map(v=>v.talla).join(', ')||'Agotado'}${cta('par-'+s,'Ver pieza')}</div>`
 }).join('')}</div>`,'Comparación')
}
async function iniciar(){
 try{
  await tienda.abrir()
  estado=(await tienda.leer()).estado
 }catch{main.innerHTML='<section><h1>Almacenamiento bloqueado</h1>Permite almacenamiento local en este navegador y recarga la tienda para conservar tu bolsa.</section>';return}
 history.scrollRestoration='manual'
 $('footer').innerHTML=pie
 document.addEventListener('error',e=>{
  if(e.target instanceof HTMLImageElement){const tag=document.createElement('span');tag.textContent='Imagen no disponible · '+e.target.alt;e.target.replaceWith(tag)}
 },true)
 document.onclick=e=>{
  const b=e.target.closest('[data-act]');if(b)accion(b)
  const a=e.target.closest('a')
  if(a&&modal.open){e.preventDefault();const dest=a.hash;cerrar();if(dest!==location.hash)location.hash=dest;return}
  if(a&&a.getAttribute('href')==='#contenido'){e.preventDefault();main.focus();return}
  if(a&&a.hash===location.hash&&a.hash){e.preventDefault();navegar()}
 }
 window.onhashchange=async()=>{
  if(ruta().startsWith('par-')&&!history.state?.origen)history.replaceState({origen:anterior||'catalogo'},'',location.href)
  estado=(await tienda.leer()).estado;navegar()
 }
 window.onfocus=async()=>{
  if(ruta()==='revisar'||modal.open||ocupado)return
  const s=(await tienda.leer()).estado
  if(s.revision!==estado.revision){estado=s;mostrar();aviso('Se actualizó tu bolsa en otra pestaña.')}
 }
 navegar()
}
iniciar()

