import {viewer} from './visor.js'
const lab=document.querySelector('.lab')
if(lab){
 const enter=document.querySelector('#ampliar')
 function full(v){
  lab.classList.toggle('wide',v)
  document.body.classList.toggle('viewing',v)
  enter.setAttribute('aria-pressed',String(v))
  enter.textContent=v?'Cerrar ×':'Ampliar ↗'
  for(const n of document.querySelectorAll('body > header,body > footer,main > :not(.lab),.skip'))n.inert=v
  enter.focus({preventScroll:true})
 }
 enter.onclick=()=>full(!lab.classList.contains('wide'))
 lab.addEventListener('webglcontextlost',()=>{if(lab.classList.contains('wide'))full(false)},true)
 window.addEventListener('keydown',e=>{if(e.key==='Escape'&&lab.classList.contains('wide'))full(false)})
 viewer(lab,Number(lab.dataset.project)).catch(()=>{lab.classList.remove('ready');lab.classList.add('failed');lab.querySelector('.fallback').textContent='Vista estática · 3D no disponible en este navegador'})
}
const dialog=document.querySelector('dialog')
if(dialog){
 const pan=dialog.querySelector('.pan'),img=pan.querySelector('img')
 let factor=1
 function zoom(value){
  factor=Math.max(1,Math.min(4,value))
  img.style.width=factor*100+'%'
  dialog.querySelector('output').textContent=Math.round(100*factor)+' %'
 }
 for(const a of document.querySelectorAll('a.zoom')){
  a.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey)return
   e.preventDefault()
   img.src=a.href;img.alt=a.querySelector('img').alt
   dialog.showModal();zoom(1);pan.scrollTo(0,0)
  })
 }
 dialog.querySelector('[data-in]').onclick=()=>zoom(factor+.5)
 dialog.querySelector('[data-out]').onclick=()=>zoom(factor-.5)
 dialog.querySelector('[data-close]').onclick=()=>dialog.close()
 let drag
 pan.onpointerdown=e=>{
  if(e.pointerType==='touch')return
  e.preventDefault()
  drag=[e.clientX+pan.scrollLeft,e.clientY+pan.scrollTop]
  pan.setPointerCapture(e.pointerId)
 }
 pan.onpointermove=e=>{if(drag)pan.scrollTo(drag[0]-e.clientX,drag[1]-e.clientY)}
 pan.onlostpointercapture=()=>drag=null
}
function sync(){
 const tab=document.querySelector('.docs a[href="'+location.hash.replace(/[^a-z0-9#-]/gi,'')+'"]')||document.querySelector('.docs a')
 for(const a of document.querySelectorAll('.docs a'))a.setAttribute('aria-current',a===tab?'true':'false')
}
sync()
addEventListener('hashchange',sync)
for(const a of document.querySelectorAll('[data-eye]')){
 a.addEventListener('click',()=>lab.querySelector('[data-mode="'+a.dataset.eye+'"]').click())
}
