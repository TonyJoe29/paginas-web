const $ = selector => document.querySelector(selector)
const fotos = [
  ['recepcion', 'La recepción', $('#foto').alt, $('#detalle').textContent],
  ['pasillo', 'Los casilleros', 'Pasillo entre dos filas de casilleros claros', 'Dos filas de casilleros enmarcan el pasillo. Pregunta al llegar dónde dejar tus cosas.'],
  ['sala', 'La sala', $('.portada img').alt, 'Los ventanales acompañan la fila de aparatos. Al fondo puedes ver las estructuras con barras y resortes.'],
  ['equipo', 'Los aparatos', $('#practica').alt, 'Los espejos reflejan las plataformas y los apoyos de madera. En tu primera clase puedes preguntar para qué sirve cada pieza.']
]
let fotoActual = 0
function mostrarFoto(indice) {
  fotoActual = (indice + fotos.length) % fotos.length
  const [archivo, nombre, alt, texto] = fotos[fotoActual]
  const imagen = $('#foto')
  imagen.src = 'fotos/' + archivo + '.jpg'
  imagen.alt = alt
  $('#numero').textContent = '0' + (fotoActual + 1) + ' / 04'
  $('#lugar').textContent = nombre
  $('#detalle').textContent = texto
}
$('.controles').hidden = false
$('#siguiente').onclick = () => mostrarFoto(fotoActual + 1)
$('#anterior').onclick = () => mostrarFoto(fotoActual - 1)
mostrarFoto(0)

let seleccion = ''
function elegir(tipo) {
  seleccion = tipo
  const duo = tipo === 'duo'
  $('#privada').setAttribute('aria-pressed', String(!duo))
  $('#duo').setAttribute('aria-pressed', String(duo))
  $('#individual').hidden = duo
  $('#pareja').hidden = !duo
  const [archivo, , alt] = fotos[duo ? 2 : 3]
  $('#practica').src = 'fotos/' + archivo + '.jpg'
  $('#practica').alt = alt
}
function destino() {
  const tipo = location.hash.slice(1)
  if (tipo !== 'privada' && tipo !== 'duo') return
  elegir(tipo)
  $('#clases').scrollIntoView()
  $('#' + tipo).focus({ preventScroll: true })
}
for (const boton of document.querySelectorAll('.selector button')) {
  document.getElementById(boton.dataset.tipo).removeAttribute("id")
  boton.id = boton.dataset.tipo
  boton.onclick = () => {
    elegir(boton.id)
    history.replaceState(null, '', '#' + boton.id)
  }
}
document.documentElement.classList.add('activo')
elegir('')
window.addEventListener('hashchange', destino)
for (const enlace of document.querySelectorAll('.opciones a')) {
  enlace.onclick = event => {
    if (location.hash === enlace.hash) {
      event.preventDefault()
      destino()
    }
  }
}
destino()

const ventana = $('dialog')
const mensaje = $('#mensaje')
const radios = [...document.querySelectorAll('input[name=tipo]')]
const nombres = { privada: 'privada', duo: 'en dúo' }
let anterior = ''
function abrirConsulta(event) {
  const inicial = seleccion || (event.currentTarget.id === 'abrir' ? 'privada' : '')
  for (const radio of radios) radio.checked = radio.value === inicial
  $('#aviso').textContent = ''
  $('#eleccion').hidden = false
  $('#borrador').hidden = true
  $('#error').textContent = ''
  ventana.showModal()
}
for (const boton of document.querySelectorAll('[aria-haspopup=dialog]')) {
  boton.hidden = false
  boton.onclick = abrirConsulta
}
$('#cerrar').onclick = () => ventana.close()
ventana.onclose = () => {
  mensaje.value = ''
  anterior = ''
}
$('#preparar').onclick = () => {
  const tipo = radios.find(radio => radio.checked)?.value
  if (!tipo) {
    $('#error').textContent = 'Elige una modalidad para continuar.'
    radios[0].focus()
    return
  }
  if (!anterior) {
    mensaje.value = 'Hola, Kaizen. Me interesa una clase ' + nombres[tipo] +
      '. Sería mi primera visita. ¿Qué horarios tienen disponibles, cuánto cuesta y qué necesito llevar?'
  } else if (tipo !== anterior) {
    const frase = 'Hola, Kaizen. Me interesa una clase ' + nombres[anterior] + '.'
    if (mensaje.value.startsWith(frase)) {
      mensaje.value = mensaje.value.replace(frase, 'Hola, Kaizen. Me interesa una clase ' + nombres[tipo] + '.')
      $('#aviso').textContent = ''
    } else {
      $('#aviso').textContent = 'Conservamos tu texto. Revisa que corresponda a la nueva modalidad.'
    }
  }
  elegir(tipo)
  if (['#privada', '#duo'].includes(location.hash)) history.replaceState(null, '', '#' + tipo)
  anterior = tipo
  $('#eleccion').hidden = true
  $('#borrador').hidden = false
  $('label[for=mensaje]').textContent = 'Clase ' + nombres[tipo] + ' · Revisa tu mensaje'
  mensaje.focus()
}
$('#editar').onclick = () => {
  $('#eleccion').hidden = false
  $('#borrador').hidden = true
  $('#error').textContent = ''
  radios.find(radio => radio.checked).focus()
}
