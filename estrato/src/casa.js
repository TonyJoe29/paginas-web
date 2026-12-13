;(()=>{
  const root = document.querySelector('.casa-archivo')
  const get = id => root.querySelector('#casa-' + id)
  const notes = [
    get('nota').textContent,
    'El croquis concentra el recorrido vertical en el centro. Sigue los bordes hacia fuera para ver cómo se alternan salientes y retiros.',
    'Abajo, el vestíbulo separa el comedor de las salas de estudio. Arriba, las habitaciones rodean un vacío central. Busca dónde aparecen las áreas de yoga y ejercicio.',
    'Desde el acceso peatonal, el camino bordea la cancha y llega a la residencia. Las zonas de convivencia ocupan los márgenes de ese recorrido.',
    'Compara la fachada principal con el corte transversal. Tras las bandas de ventanas aparece una escalera que enlaza los niveles.',
    'Las diagonales de la fachada lateral contrastan con los pisos horizontales del corte longitudinal. La cancha prolonga el espacio colectivo al exterior.'
  ]
  const img = get('hoja'), frame = get('marco')
  const privateCopy = img.src.endsWith('.webp')
  let zoom = 100
  function resize(value) {
    zoom = Math.min(400, Math.max(100, value))
    img.style.width = img.style.height = zoom + '%'
    get('zoom').textContent = zoom + ' %'
    get('menos').disabled = zoom === 100
    get('mas').disabled = zoom === 400
    frame.scrollTo((frame.scrollWidth-frame.clientWidth)/2,(frame.scrollHeight-frame.clientHeight)/2)
  }
  for(const button of root.querySelectorAll('[data-hoja]')){
    button.onclick = () => {
      for(const sibling of button.parentElement.children) sibling.setAttribute('aria-pressed',String(button===sibling))
      const page = Number(button.dataset.hoja)
      img.src = 'img/casa-' + page + (privateCopy ? '.webp' : '.svg')
      img.alt = button.textContent + '. ' + notes[page-3]
      get('nota').textContent = notes[page-3]
      resize(100)
    }
  }
  get('mas').onclick = () => resize(zoom+50)
  get('menos').onclick = () => resize(zoom-50)
  get('zoom').onclick = () => resize(100)
})()
