const $ = s => document.querySelector(s)
const all = s => Array.from(document.querySelectorAll(s))
const cards = all('article')
const panel = $('#panel')
const content = $('#contenido')
const quantities = cards.map(() => 0)
let current = 0

function select(step) {
  current = (current + step + cards.length) % cards.length
  $('#muestra').dataset.index = current
  all('.perfil').forEach((item,i) => item.setAttribute('aria-hidden', i !== current))
  all('.toma').forEach((item,i) => {
    if(i === current && item.dataset.srcset && !item.srcset) item.srcset = item.dataset.srcset
    item.classList.toggle('selected', i === current)
    item.setAttribute('aria-hidden', i !== current)
  })
  $('#position').textContent = String(current+1).padStart(2,'0')
}
select(0)
document.body.classList.add('ready')
$('#prev').onclick = () => select(-1)
$('#next').onclick = () => select(1)
let start
$('.foto').onpointerdown = e => { if(e.isPrimary) start = e.clientX }
$('.foto').onpointercancel = () => start = undefined
$('.foto').onpointerup = e => {
  if(e.isPrimary && Math.abs(e.clientX-start)>50) select(e.clientX<start?1:-1)
  start = undefined
}

function show(title,html,focus) {
  content.innerHTML = '<h2 id="titulo" tabindex="-1">'+title+'</h2>'+html
  if(!panel.open) panel.showModal()
  const target = focus && panel.querySelector(focus)
  if(!target) panel.scrollTop = 0
  ;(target || $('#titulo')).focus({preventScroll:true})
}
$('.close').onclick = () => panel.close()
$('#ver').onclick = () => {
  const card = cards[current].cloneNode(true)
  const title = card.querySelector('h3')
  title.remove()
  card.querySelector('details').open = true
  show(title.textContent,card.outerHTML+'<p>Compra simulada · Sin pagos ni envíos.</p>')
}
function bag(focus) {
  const count = quantities.reduce((a,b) => a+b,0)
  $('#count').textContent = count
  $('#bag').setAttribute('aria-label','Abrir bolsa, '+count+' unidades')
  if(!count) return show('Tu bolsa','<p>Tu bolsa está vacía.</p><a href="#tabletas" id="explorar">Explorar tabletas ↓</a>')
  let total = 0
  const lines = quantities.map((n,i) => {
    if(!n) return ''
    const card = cards[i]
    const subtotal = n * Number(card.dataset.price)
    total += subtotal
    const name = card.querySelector('h3').textContent
    return `<div class="item">${card.querySelector('img').outerHTML}
    <div><h3>${name}</h3>
    <button class="minus" data-id="${i}" aria-label="Restar una unidad de ${name}">−</button> ${n}
    <button class="plus" data-id="${i}" aria-label="Sumar una unidad de ${name}">+</button>
    <button class="remove" data-id="${i}" aria-label="Quitar ${name}">Quitar</button>
    </div><strong>$${subtotal}</strong></div>`
  }).join('')
  show('Tu bolsa',lines+`<div class="row" id="total" role="status">Total · ${count} ud. <strong>$${total} MXN</strong></div>
    <p>Compra simulada. No se realiza ningún cobro ni se envía un pedido.</p>
    <button class="primary" id="finish">Finalizar simulación <span class="arrow"></span></button>`,focus)
}
$('#bag').onclick = () => bag()
document.addEventListener('click',e => {
  if(e.target.closest('#explorar')) panel.close()
  if(e.target.closest('#finish')){
    const summary = $('#total').innerText
    quantities.fill(0)
    $('#count').textContent = 0
    $('#bag').setAttribute('aria-label','Abrir bolsa, 0 unidades')
    show('Simulación completada','<p>'+summary+'</p><p>No se hizo ningún cobro ni se envió un pedido.</p><a href="#tabletas" id="explorar">Volver a las tabletas</a>')
  }
  const button = e.target.closest('button[data-id]')
  if(!button) return
  const i = Number(button.dataset.id)
  const action = button.className
  quantities[i] = action==='remove'?0:quantities[i]+(action==='minus'?-1:1)
  bag('.'+action+'[data-id="'+i+'"]')
})