const uno = selector => document.querySelector(selector)
const reducir = matchMedia('(prefers-reduced-motion: reduce)')
const animar = (el, frames, duration) => {
  if (!reducir.matches) el.animate(frames, {duration, easing:'ease-out'})
}
reducir.addEventListener('change', () => {
  if (reducir.matches) document.getAnimations().forEach(a => a.cancel())
})

function fotosDiferidas() {
  function cargar(picture) {
    for (const el of picture.children) {
      el.srcset=el.dataset.srcset
      if (el.dataset.src) el.src=el.dataset.src
    }
  }
  const observer = 'IntersectionObserver' in window && new IntersectionObserver(entradas=>{
    for (const e of entradas) if (e.isIntersecting) {
      observer.unobserve(e.target)
      cargar(e.target)
    }
  },{rootMargin:'210px 0px'})
  for(const plantilla of document.querySelectorAll('.diferido')){
    const picture=plantilla.content.firstElementChild
    plantilla.replaceWith(picture)
    if(observer) observer.observe(picture)
    else cargar(picture)
  }
}

function navegacion() {
  const enlaces = Array.from(document.querySelectorAll('nav a'))
  const secciones = enlaces.map(a => uno(a.hash))
  const header = uno('header')
  let anterior
  function marcar() {
    const y = header.offsetHeight + innerHeight * .26
    let i = secciones.findLastIndex(s => s.getBoundingClientRect().top <= y)
    if (Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight) i = enlaces.length-1
    if (i === anterior) return
    enlaces.forEach((a,k) => {
      if (i === k) a.setAttribute('aria-current','location')
      else a.removeAttribute('aria-current')
    })
    anterior = i
  }
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--h',header.offsetHeight+'px')
    marcar()
  }).observe(header)
  window.addEventListener('scroll',marcar,{passive:true})
  marcar()
}

function carrusel() {
  const zona = uno('#inicio')
  const escena = uno('.escena')
  const aviso = uno('.aviso')
  const controles = uno('.mandos')
  const originales = [escena.firstElementChild.cloneNode(true), ...uno('#diapositivas').content.children]
  const inicial = escena.querySelector('img')
  const fallo = () => {
    if (!escena.contains(inicial)) return
    zona.classList.add('fallo')
    aviso.textContent = 'No se pudo cargar la portada. Prueba otra foto.'
  }
  inicial.addEventListener('error',fallo)
  if (inicial.complete && !inicial.naturalWidth) fallo()
  let actual=0, destino=0, serie=0
  async function ir(paso) {
    const turno=++serie
    destino=(destino+paso+originales.length)%originales.length
    const nuevo=document.importNode(originales[destino],true)
    nuevo.dataset.n=destino
    const img=nuevo.querySelector('img')
    img.loading='eager'
    img.fetchPriority='auto'
    aviso.textContent=''
    try {
      await img.decode()
    } catch {
      if (turno!==serie) return
      aviso.textContent='Foto no disponible. Avanza o vuelve para reintentar.'
      return
    }
    if (turno!==serie) return
    const previo=escena.lastElementChild
    escena.replaceChildren(previo,nuevo)
    previo.setAttribute('aria-hidden','true')
    actual=destino
    zona.classList.remove('fallo')
    zona.classList.toggle('otro',actual!==0)
    uno('#numero').textContent='0'+(actual+1)+' — 05'
    if (!reducir.matches) {
      const a=nuevo.animate([{opacity:0},{opacity:1}],{duration:480,easing:'ease-out'})
      a.finished.then(()=>previo.remove(),()=>previo.remove())
    } else previo.remove()
  }
  controles.hidden=false
  controles.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>ir(i?1:-1))
  let inicio
  zona.onpointerdown=e=>{
    if (!e.isPrimary || e.target.closest('button')) return
    inicio=e
    zona.setPointerCapture(e.pointerId)
  }
  zona.onpointercancel=()=>inicio=null
  zona.onpointerup=e=>{
    if (inicio?.pointerId!==e.pointerId) return
    const dx=e.clientX-inicio.clientX, dy=e.clientY-inicio.clientY
    inicio=null
    if (Math.abs(dx)>45 && Math.abs(dx)>1.3*Math.abs(dy)) ir(dx<0?1:-1)
  }
}

function carta() {
  const lista=uno('.categorias')
  const botones=Array.from(lista.children)
  const paneles=Array.from(uno('.paneles').children)
  const producto=uno('.producto')
  let solicitud=0
  function elegir(i,cambiar=true) {
    botones.forEach((b,j)=>{
      const activo=i===j
      b.setAttribute('aria-selected',activo)
      b.tabIndex=activo?0:-1
      const panel=paneles[j]
      panel.setAttribute('role','tabpanel')
      panel.setAttribute('aria-labelledby',b.id)
      panel.setAttribute('aria-hidden',!activo)
      panel.tabIndex=activo?0:-1
    })
    if (!cambiar) return
    const panel=paneles[i]
    animar(panel,[{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'none'}],210)
    const foto=document.importNode(panel.querySelector('template').content.firstElementChild,true)
    const img=foto.querySelector('img')
    const turno=++solicitud
    img.loading='eager'
    img.decode().then(()=>{
      if (solicitud!==turno) return
      producto.replaceChildren(foto)
      animar(foto,[{opacity:.35},{opacity:1}],210)
    }).catch(()=>{
      if (solicitud===turno) producto.textContent='Imagen no disponible. Vuelve a pulsar la categoría para reintentar.'
    })
  }
  botones.forEach((b,i)=>{
    b.onclick=()=>elegir(i)
    b.onkeydown=e=>{
      const n=botones.length
      const k={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[e.key]
      if (!Number.isInteger(k)) return
      e.preventDefault()
      botones[k].focus()
      elegir(k)
    }
  })
  uno('.paneles').classList.add('enhanced')
  elegir(0,false)
  lista.hidden=false
}
fotosDiferidas()
navegacion()
carrusel()
carta()
