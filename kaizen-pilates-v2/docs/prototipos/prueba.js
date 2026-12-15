const vista=document.querySelector('#vista'), dialog=document.querySelector('dialog')
const form=document.querySelector('form'), resultado=document.querySelector('section'), error=document.querySelector('#error')
const ruta=location.search.slice(1)==='B'?'B':location.search.slice(1)==='C'?'C':'A'
document.body.className=ruta
const fotos=[
 ['recepcion','Mostrador con el nombre de Kaizen Pilates','La <i>recepción</i>','Tu visita empieza en Plaza Encanto, en la Marina de Mazatlán. Antes de ir, confirma tu horario con el estudio.'],
 ['pasillo','Pasillo entre dos filas de casilleros blancos','Los <i>casilleros</i>','El estudio cuenta con casilleros. Pregunta qué necesitas llevar a tu primera clase.'],
 ['sala','Aparatos de Pilates junto a los ventanales','La <i>sala</i>','La luz entra por los ventanales y recorre la fila de aparatos. Aquí puedes practicar en una clase privada o en dúo.'],
 ['equipo','Aparatos de Pilates frente a los espejos del estudio','Los <i>aparatos</i>','¿Es la primera vez que los ves? Puedes empezar sin experiencia. Quien te guía observa tus movimientos y adapta los ejercicios.']
]
const link=(h,t,c='')=>'<a class="'+c+'" href="#'+h+'">'+t+'</a>'
const consultar=(t='Preparar consulta',c='accion')=>'<button class="'+c+'" data-abrir>'+t+' <span>↗</span></button>'
let anterior=''
const marca=link('inicio','Kaizen <i>Pilates</i>','marca')
const direccion='Plaza Encanto · Av. Carlos Canseco 6052, Marina Mazatlán'
function render(){
 const hash=location.hash.slice(1), cap=/^foto[0-3]$/.test(hash)?Number(hash.at(-1)):-1
 const modalidad=hash==='privada'?'privada':hash==='duo'?'en dúo':''
 const n=cap>=0?cap:ruta==='B'?0:modalidad==='privada'?3:2
 const [archivo,alt,titulo,copy]=fotos[n]
 const foto='<img src="../../fotos/'+archivo+'.jpg" alt="'+alt+'">'
 const header='<header>'+marca+'<nav>'+(ruta==='B'?(cap<0 && !modalidad && hash!=='clases'?link('clases','Clases'):link('inicio','Índice')):link('foto0','El estudio'))+consultar('Primera clase','visita')+'</nav></header>'
 const pie='<footer>'+direccion+'<br>Fotografías de Kaizen Pilates · Junio de 2024</footer>'
 const opciones=link('privada','Clase privada <span>↗</span>')+link('duo','Clase en dúo <span>↗</span>')
 let contenido=''
 if(cap>=0){
 contenido='<main class="detalle">'+foto+'<article><small>El estudio　 /　 0'+(n+1)+' de 04</small><h1>'+titulo+'</h1><p>'+copy+'</p><div class="pasos">'+link(n?'foto'+(n-1):'inicio',n?'← Anterior':'← Inicio')+link(n===3?'clases':'foto'+(n+1),n===3?'Ver clases →':'Siguiente →')+'</div>'+consultar()+'</article></main>'
 }else if(modalidad){
 contenido='<main class="detalle">'+foto+'<article><small>Modalidades　 /　 Mazatlán</small><h1>Clase <i>'+modalidad+'</i></h1><p>'+(hash==='privada'?'Practicas de forma individual. Cuéntale al estudio qué buscas y pregunta por un horario para ti.':'Comparte la sesión con otra persona. Consulten qué horario tiene espacio para las dos y qué llevar.')+'</p>'+consultar()+'<div class="pasos">'+link(hash==='privada'?'duo':'privada',hash==='privada'?'Comparar con dúo':'Comparar con privada')+link('inicio','Volver al inicio')+'</div></article></main>'
 }else if(hash==='clases'||ruta==='C'){
 contenido='<main class="inmersiva">'+foto+'<article><small>Pilates en Mazatlán</small><h1>¿Cómo quieres <i>practicar?</i></h1><div class="opciones">'+opciones+'</div></article></main>'
 }else if(ruta==='A'){
 contenido='<main class="portada">'+foto+'<article><small>Marina Mazatlán　 /　 Sinaloa</small><h1>Encuentra <br>tu <i>práctica.</i></h1><p>Clases de Pilates privadas y en dúo. Empieza a tu ritmo, incluso si es tu primera vez.</p>'+link('clases','Explorar clases <span>→</span>','accion')+'</article>'+link('foto2','Ver la sala　 ↗','leyenda')+'</main>'
 }else{
 contenido='<main class="editorial"><figure>'+foto+'<figcaption>01　 Recepción　 /　 Kaizen Pilates</figcaption></figure><article><small>Mazatlán, Sinaloa　 ·　 Visita al estudio</small><h1>Dentro de <br><i>Kaizen.</i></h1><div class="indice">'+fotos.map((f,i)=>link('foto'+i,'<small>0'+(i+1)+'</small>'+f[2].replace(/<\/?i>/g,'')+'<span>↗</span>')).join('')+'</div>'+link('clases','Ver modalidades →','directo')+'</article></main>'
 }
 vista.innerHTML=header+contenido+pie
 document.body.classList.toggle('llena',!!vista.querySelector('.inmersiva'))
 document.body.classList.toggle('partida',!!vista.querySelector('.portada'))
 vista.querySelectorAll('[data-abrir]').forEach(btn=>btn.onclick=()=>{
 anterior='';form.reset();form.hidden=false;resultado.hidden=true;error.textContent=''
 if(modalidad)form.elements.tipo.value=modalidad
 dialog.showModal()
 })
 const h=vista.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true});window.scrollTo(0,0)
}
document.querySelector('.cerrar').onclick=()=>dialog.close()
form.onsubmit=e=>{
 e.preventDefault()
 const tipo=form.elements.tipo.value
 if(!tipo){error.textContent='Elige privada o en dúo para continuar.';form.querySelector('input').focus();return}
 error.textContent='';form.hidden=true;resultado.hidden=false
 const texto=document.querySelector('textarea')
 if(anterior)texto.value=texto.value.replace('clase '+anterior,'clase '+tipo)
 else texto.value='Hola, Kaizen. Me interesa una clase '+tipo+'. Sería mi primera visita. ¿Qué horarios tienen disponibles, cuánto cuesta y qué necesito llevar?'
 anterior=tipo
 texto.focus()
}
document.querySelector('#editar').onclick=()=>{resultado.hidden=true;form.hidden=false;form.querySelector(':checked').focus()}
window.onhashchange=render
render()
