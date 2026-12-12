const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const show = el => { el.hidden = false }
const pressed = (el,value) => el.setAttribute('aria-pressed',String(value))
const menu = $('#menu')
show(menu)
function toggle(open){
  menu.setAttribute('aria-expanded',String(open))
  menu.textContent = open?'Cerrar':'Menú'
}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')==='false')
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){
    toggle(false)
    menu.focus()
  }
})
document.addEventListener('focusin',e=>{if(!e.target.closest('header')) toggle(false)})
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggle(false)})

if($('#stage')){
  const stage=$('#stage'), buttons=all('.thumbs button'), slides=all('template')
  let index=0
  function go(n){
    index=(n+slides.length)%slides.length
    const previous=stage.querySelector('.scene:last-child')
    const scene=slides[index].content.firstElementChild.cloneNode(true)
    previous.setAttribute('aria-hidden','true')
    previous.inert=true
    previous.querySelector('.captionHero').remove()
    stage.replaceChildren(previous,scene)
    const image=scene.querySelector('img')
    image.classList.add('incoming')
    const ready=()=>{
      image.classList.remove('incoming')
      setTimeout(()=>previous.remove(),550)
    }
    image.decode().then(ready,ready)
    buttons.forEach((b,i)=>pressed(b,i===index))
    $('#counter').textContent='0'+(index+1)
    $('.track').style.setProperty('--step',(index+1)/slides.length)
  }
  buttons.forEach((b,i)=>b.onclick=()=>{if(i!==index)go(i)})
  $('#anterior').onclick=()=>go(index-1)
  $('#siguiente').onclick=()=>go(index+1)
  show($('.controls'))
}
if($('.filters')){
  const filters=all('[data-filter]')
  filters.forEach((btn,i)=>btn.onclick=()=>{
    filters.forEach(b=>pressed(b,b===btn))
    let count=0
    all('.project').forEach(p=>{
      p.hidden=i!==0 && p.dataset.category!==btn.dataset.filter
      if(!p.hidden) count++
    })
    $('.filters span').textContent=count+(count===1?' proyecto':' proyectos')
  })
  show($('.filters'))
}
if($('.compare')){
  const range=$('input[type=range]'), modes=all('.switch button')
  const update=()=>{
    $('.compare').style.setProperty('--cut',range.value+'%')
    const side=$('.layer img').hidden?'trazo':'noche'
    range.setAttribute('aria-valuetext',range.value+'% '+side+', '+(100-range.value)+'% día')
  }
  modes.forEach((btn,i)=>btn.onclick=()=>{
    modes.forEach(b=>pressed(b,b===btn))
    all('.layer img').forEach((img,j)=>img.hidden=i===j)
    range.value=50
    update()
  })
  range.oninput=update
  update()
  ;[range,$('.switch'),$('.handle')].forEach(show)
}
const form=$('form')
if(form){
  const status=form.querySelector('[role=status]')
  form.onsubmit=e=>{
    e.preventDefault()
    const summary=['tipo','servicio','ubicacion','presupuesto'].map(name=>form.elements[name].value).filter(Boolean)
    status.textContent='Consulta simulada. '+summary.join(' · ')+' MXN. No se enviaron ni guardaron datos.'
    show(form.querySelector('[type=reset]'))
    status.focus()
  }
  function clearMessage(){
    status.textContent=''
    form.querySelector('[type=reset]').hidden=true
  }
  form.oninput=clearMessage
  form.onreset=()=>{clearMessage();form.elements.tipo.focus()}
  show(form)
}
