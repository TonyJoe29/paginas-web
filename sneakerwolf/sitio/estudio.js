const $=s=>document.querySelector(s)
const stage=$('.stage'), still=$('.still'), canvas=$('canvas'), toggle=$('.load'), statusText=$('.status')
const views={
  perfil:[0,0,'Perfil exterior'],frente:[-.76,.34,'Puntera y cordones'],suela:[0,-1.57,'Suela con tacos'],
  arriba:[Math.PI,1.57,'Vista superior'],lado:[Math.PI,.18,'Perfil interior'],talon:[2.35,.3,'Talón']
}
let angle,pitch,paint,frame,drag,active=false,zoom=1,selected
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let settle
function draw(moving=false){
  clearTimeout(settle)
  cancelAnimationFrame(frame)
  frame=requestAnimationFrame(()=>{
    if(!active)return
    paint(angle,pitch,zoom,moving)
    if(moving)settle=setTimeout(()=>draw(),160)
  })
}
let lastGood, retried=false
still.onload=()=>{lastGood=still.getAttribute('src').split('/').pop().split('.')[0];retried=false}
still.onerror=()=>{
  if(active)return
  if(!retried){
    retried=true
    const id=lastGood||'perfil'
    if(id!==selected){
      select(id,false)
      history.replaceState({id},'', '?vista='+id+location.hash)
    }
  }
  statusText.textContent='Esa imagen no cargó. Selecciona otra vista o pulsa de nuevo para reintentar.'
}
function select(id,save){
  const [a,b,title]=views[id]
  angle=a;pitch=b;selected=id;zoom=1
  magnify(false)
  if(save&&!active)statusText.textContent=''
  if(!active){
    if(still.getAttribute('src')!=='medios/'+id+'.webp'||(still.complete&&!still.naturalWidth)){
      still.src='medios/'+id+'.webp'
    }else if(still.naturalWidth)lastGood=id
  }
  still.alt='Tenis azul con acentos naranja. '+title
  $('.caption').textContent=title
  document.querySelectorAll('[data-id]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.id===id)))
  if(save) history.pushState({id},'', '?vista='+id+'#tenis')
  if(save&&!reduced.matches&&!active)still.animate([{opacity:.65},{opacity:1}],{duration:180})
  draw()
}
function restore(){
  const v=new URLSearchParams(location.search).get('vista')
  select(Object.hasOwn(views,v)?v:stage.dataset.start,false)
}
addEventListener('popstate',restore)
document.querySelectorAll('[data-id]').forEach(el=>el.onclick=()=>select(el.dataset.id,true))
restore()
function mode(on,msg){
  active=on
  stage.classList.toggle('live',on)
  magnify(false)
  canvas.hidden=!on;still.hidden=on
  toggle.textContent=on?'Cerrar 3D':paint?'Volver al 3D':'Activar 3D · 13,9 MB'
  statusText.textContent=msg
  toggle.removeAttribute('aria-disabled')
  if(!on)select(selected,false)
  draw()
}
function failure(){
  paint=null
  mode(false,'3D no disponible. Usa las vistas o vuelve a intentarlo desde el servidor local.')
  toggle.textContent='Reintentar 3D'
}
toggle.onclick=async()=>{
  if(active)return mode(false,'Vistas fijas')
  if(toggle.hasAttribute('aria-disabled'))return
  toggle.setAttribute('aria-disabled','true')
  const start=scrollY
  statusText.textContent='Cargando el escaneo…'
  try{
    paint??=await visor(canvas)
    mode(true,'Arrastra o usa las flechas para girar. Inicio restablece la vista.')
    if(document.activeElement===toggle&&Math.abs(scrollY-start)<30){
      canvas.focus({preventScroll:true})
      canvas.scrollIntoView({block:"nearest"})
    }
  }catch{failure()}
}
canvas.onwebglcontextlost=e=>{e.preventDefault();failure()}
new ResizeObserver(()=>draw()).observe(stage)
function turn(x,y){
  angle+=x;pitch=Math.max(-Math.PI/2,Math.min(Math.PI/2,pitch+y))
  $('.caption').textContent='Giro libre'
  document.querySelectorAll('[data-id]').forEach(el=>el.setAttribute('aria-pressed','false'))
  draw(true)
}
canvas.onpointerdown=e=>{
  if(!e.isPrimary)return
  canvas.setPointerCapture(e.pointerId)
  drag=[e.clientX,e.clientY]
}
canvas.onlostpointercapture=()=>drag=null
canvas.onpointermove=e=>{
  if(!drag||!e.isPrimary)return
  turn((e.clientX-drag[0])*.012,(e.clientY-drag[1])*.012)
  drag=[e.clientX,e.clientY]
}
canvas.onkeydown=e=>{
  const step={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,.2],ArrowDown:[0,-.2]}[e.key]
  if(step){e.preventDefault();turn(...step)}
  if(e.key==='Home'){e.preventDefault();restore()}
}
const ask=$('#pregunta'),result=$('output')
$('#preparar').onclick=()=>{
  result.textContent=ask.value?'Borrador local · '+ask.value+' No se envió ningún mensaje.':'Elige una pregunta para continuar.'
  if(!ask.value)ask.focus()
}
ask.onchange=()=>result.textContent=''




function magnify(on){
  zoom=on?1.46:1
  $('.zoom').setAttribute('aria-pressed',String(on))
  $('.zoom').textContent=on?'− Alejar':'+ Ampliar'
  still.classList.toggle('big',on&&!active)
  draw()
}
$('.zoom').onclick=()=>magnify(zoom===1)
$('.reset').onclick=()=>select(selected,false)
for(const button of document.querySelectorAll('.filtro')){
  button.onclick=()=>{
    for(const row of document.querySelectorAll('[data-grupo]')){
      row.hidden=button.dataset.tipo!=='todo'&&button.dataset.tipo!==row.dataset.grupo
      if(row.hidden)row.open=false
    }
    for(const item of document.querySelectorAll('.filtro'))item.setAttribute('aria-pressed',String(item===button))
    const count=document.querySelectorAll('[data-grupo]:not([hidden])').length
    $('.total').textContent=count+(count===1?' referencia':' referencias')
  }
}
for(const a of document.querySelectorAll('[data-pregunta]')){
  a.onclick=()=>{
    ask.selectedIndex=Number(a.dataset.pregunta)
    result.textContent=''
  }
}
$('.compare').oninput=e=>$('.split').style.setProperty('--corte',e.target.value+'%')

