const route=document.body.className, main=document.querySelector('main')
const products=[
 ['adidas','Samba','Negro y blanco',2390,'a11.png','Perfil bajo, tres franjas claras y suela oscura.','Con pantalón recto y una playera blanca.'],
 ['Jordan','Air Jordan 4','Blanco y verde',4290,'h1.jpg','Malla en los costados y acentos en verde suave.','Con pantalón cargo de corte amplio.'],
 ['Nike','Air Force 1','Blanco',2690,'c5.jpg','Blanco de punta a talón y suela de borde alto.','Con mezclilla azul y calcetas claras.'],
 ['Nike','Cortez','Blanco y negro',1990,'d1.jpg','Punta redonda y un contraste negro sobre blanco.','Con shorts largos y una camisa abierta.']
].map(([brand,name,color,price,file,detail,look],id)=>({brand,name,color,price,file,detail,look,id}))
const money=n=>'$'+n.toLocaleString('es-MX')+' MXN'
const img=(p,file=p.file)=>`<img src="medios/${file}" alt="${p.brand} ${p.name}, ${p.color}" class="p${p.id}">`
const key='rotacion-'+route
let bag={},pair=[0,1],filter='',size='',q=''
try{bag=JSON.parse(localStorage.getItem(key))||{}}catch{}
const cta=(link,label)=>`<a class="cta" href="#${link}">${label} <span>↗</span></a>`
function header(){
 document.querySelector('header').innerHTML=`<a class="logo" href="#inicio">Sneakerwolf</a><small>Mazatlán, MX</small><nav><a href="#catalogo">Tenis</a><a href="#buscar">Buscar</a><a href="#bolsa">Bolsa (${Object.values(bag).reduce((s,v)=>s+v,0)})</a></nav><small class="demo">Venta simulada</small>`
}
function choose(p){
 return `<div class="choose"><b>${p.brand}</b><h2>${p.name}</h2><div class="line"><span>${p.color}</span><strong>${money(p.price)}</strong></div><p>${p.detail}</p>
 <fieldset><legend>Talla MX en cm</legend>${[24,25,26,27,28].map(n=>`<button data-size="${n}" aria-pressed="false" ${n===25?'disabled aria-label="25 agotada"':''}>${n}</button>`).join('')}</fieldset>
 <div role="status">25 agotada · Máximo dos por talla</div>
 <button class="cta" data-add="${p.id}">Agregar a la bolsa <span>＋</span></button>
 ${location.hash.startsWith('#par')?`<p>${p.look}</p>`:'<a href="#par0">Ver detalles y fotos ↗</a>'}</div>`
}
function cards(list){
 return `<div class="cards">${list.map(p=>`<a href="#par${p.id}"><div class="photo">${img(p)}</div><div><small>${p.brand}</small><h3>${p.name}</h3><span>${p.color}</span>${route==='b'?'<p>'+p.look+'</p>':''}<strong>${money(p.price)}</strong></div></a>`).join('')||'<p>Sin coincidencias. Prueba con otra marca o borra la búsqueda.</p>'}</div>`
}
function home(){
 const p=products[0]
 if(route==='a')return `<section class="lead"><div class="poster"><small>Rotación local / Mazatlán</small><h1>¿Qué par<br>sale hoy?</h1>${img(p)}</div>${choose(p)}</section><section><h2>Más pares</h2>${cards(products.slice(1))}</section>`
 if(route==='b')return `<section class="story"><img src="medios/f3.jpg" alt="Mezclilla y patineta sobre un muro de ladrillo"><div><small>Rotación local · Foto de inspiración</small><h1>En la<br><i>calle</i></h1><p>De la banqueta a la pista. El Samba y tres pares más para llevar con mezclilla.</p>${cta('catalogo','Ver la selección')}</div></section><section class="feature"><div><small>El par de hoy</small><h2>Mezclilla recta</h2>${cta('par0','Ver adidas Samba')}</div>${img(p)}</section>`
 return `<section class="desk"><h1>¿Qué par sale hoy?</h1><p>Cambia un par para comparar. Fotos a distinta escala.</p>${comparison()}</section>`
}
function comparison(){
 return '<div class="pair">'+pair.map((id,j)=>{
 const p=products[id]
 const diff=p.price-products[pair[1-j]].price
 return `<article><label>${j?'Segundo':'Primer'} par<select data-side="${j}">${products.map(x=>`<option value="${x.id}" ${id===x.id?'selected':''} ${pair[1-j]===x.id?'disabled':''}>${x.brand==="Jordan"?"":x.brand} ${x.name}</option>`).join('')}</select></label><div class="photo">${img(p)}</div><h3>${p.name}</h3><span>${p.color}</span><strong>${money(p.price)}</strong><span class="diff">${diff<0?money(-diff)+' menos':' '}</span><p>${p.detail}</p><a class="cta" href="#par${id}" aria-label="Elegir talla de ${p.name}">Elegir talla <span>↗</span></a></article>`
 }).join('')+'</div>'
}
function results(){
 return cards(products.filter(p=>(!filter||p.brand===filter)&&[p.brand,p.name,p.color].join(' ').toLowerCase().includes(q.trim().toLowerCase())))
}
function catalog(){
 return `<section><h1>${route==='b'?'De calle':route==='c'?'Explorar pares':'Tenis'}</h1><div class="filters"><input type="search" aria-label="Buscar por modelo, marca o color" placeholder="Modelo, marca o color">${['','adidas','Nike','Jordan'].map(x=>`<button data-filter="${x}" aria-pressed="${filter===x}">${x||'Todos'}</button>`).join('')}${route==='c'?'<a href="#inicio">Comparar ↗</a>':''}</div><div id="results" aria-live="polite">${results()}</div></section>`
}
function pdp(p){
 return `<section><a href="#catalogo">← Todos los tenis</a><div class="detail"><div><button class="photo" data-zoom aria-label="Ampliar foto de ${p.name}">${img(p)}<span>Ampliar ＋</span></button>${p.id===0?'<button data-photo="a11.png" aria-pressed="true">Perfil</button><button data-photo="a12.jpg" aria-pressed="false">En contexto</button>':''}</div>${choose(p)}</div><h2>Otros pares</h2>${cards(products.filter(x=>p!==x))}</section><dialog><button data-close>Cerrar ×</button></dialog>`
}
function cart(review){
 let total=0
 const lines=Object.entries(bag).map(([k,n])=>{
 const [id,s]=k.split('-'),p=products[id]; total+=n*p.price
 return `<article>${img(p)}<div><h3>${p.name}</h3>${!review&&route==='a'?`<select aria-label="Talla en cm para ${p.name}" data-change="${k}">${[24,26,27,28].map(t=>`<option value="${t}" ${s==t?'selected':''} ${s!=t&&bag[id+'-'+t]?'disabled':''}>${t} cm</option>`).join('')}</select>`:s+' cm'} · ${money(p.price)} c/u<div>${review?'Cantidad '+n:`<button data-dec="${k}" aria-label="Reducir cantidad" ${n===1?'disabled':''}>−</button> ${n} <button data-inc="${k}" aria-label="Aumentar cantidad" ${n===2?'disabled':''}>+</button><button data-remove="${k}">Quitar</button>`}</div></div></article>`
 }).join('')
 return `<section><h1>${review?'Revisa tu pedido':'Tu bolsa'}</h1>${lines?`<div class="cart"><div>${lines}</div><aside><div class="line">Total <strong>${money(total)}</strong></div><p>Compra simulada. Sin cobro ni envío.</p>${review?'<button class="cta" data-confirm>Confirmar simulación</button><a href="#bolsa">Editar bolsa</a>':cta('revisar','Revisar pedido')}</aside></div>`:'<p>Tu bolsa está vacía.</p>'}<a href="#catalogo">Seguir explorando ↗</a></section>`
}
function render(){
 const page=location.hash.slice(1)
 size='';header()
 main.innerHTML=['catalogo','buscar'].includes(page)?catalog():/^par[0-3]$/.test(page)?pdp(products[page[3]]):['bolsa','revisar'].includes(page)?cart(page==='revisar'):page==='listo'&&history.state?.done?'<section><h1>Simulación completa</h1><p>Sin cobro ni pedido real.</p>'+cta('catalogo','Ver tenis')+'</section>':home()
 main.focus({preventScroll:true});window.scrollTo(0,0)
 const input=main.querySelector('input')
 if(input){input.value=q;if(page==='buscar')input.focus()}
}
function save(){try{localStorage.setItem(key,JSON.stringify(bag))}catch{}}
main.oninput=e=>{if(e.target.matches('input')){q=e.target.value;document.querySelector('#results').innerHTML=results()}}
main.onchange=e=>{
 const k=e.target.dataset.change
 if(k){
 const next=k.split('-')[0]+'-'+e.target.value
 if(!bag[next]){bag[next]=bag[k];delete bag[k];save();render();main.querySelector('[data-change="'+next+'"]').focus()}
 return
 }
 const j=e.target.dataset.side
 if(j!==undefined){pair[j]=Number(e.target.value);main.querySelector('.pair').outerHTML=comparison();main.querySelector('[data-side="'+j+'"]').focus()}
}
main.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const d=b.dataset,status=main.querySelector('[role=status]')
 function press(a){main.querySelectorAll('[data-'+a+']').forEach(x=>x.setAttribute('aria-pressed',x===b))}
 if(d.size){size=d.size;press('size');status.textContent=size+' cm · '+(2-(bag[main.querySelector('[data-add]').dataset.add+'-'+size]||0))+' disponibles'}
 if(d.add){
 const k=d.add+'-'+size
 if(!size)return status.textContent='Elige una talla para continuar.'
 if(bag[k]>=2)return status.textContent='Ya tienes dos en la bolsa. Elige otra talla.'
 bag[k]=(bag[k]||0)+1;save();location.hash='bolsa'
 }
 if(d.filter!==undefined){filter=d.filter;press('filter');document.querySelector('#results').innerHTML=results()}
 if(d.photo){press('photo');main.querySelector('.photo img').src='medios/'+d.photo}
 const modal=main.querySelector('dialog')
 if('zoom' in d){modal.querySelector('img')?.remove();modal.append(b.querySelector('img').cloneNode());modal.showModal()}
 if('close' in d)modal.close()
 if(d.inc||d.dec||d.remove){
 const k=d.inc||d.dec||d.remove
 if(d.remove)delete bag[k];else bag[k]=Math.min(2,Math.max(1,bag[k]+(d.inc?1:-1)))
 save();render();const next=d.inc?'dec':'inc';main.querySelector('[data-'+next+'="'+k+'"]')?.focus()
 }
 if('confirm' in d){bag={};save();history.replaceState({done:true},'','#listo');render()}
}
document.querySelector('header').onclick=e=>{
 if(e.target.hash==='#catalogo'||e.target.hash==='#buscar'){
 filter=q=''
 if(location.hash===e.target.hash)render()
 }
}
window.onhashchange=render;render()
