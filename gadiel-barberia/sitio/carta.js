const carta = document.querySelector('fieldset')
const resumen = document.querySelector('#resumen')
const dialogo = document.querySelector('dialog')
const simular = document.querySelector('#simular')

function actualizar() {
  const fila = carta.querySelector(':checked').closest('label')
  const [nombre, tiempo, precio] = fila.querySelectorAll('strong, time, b')
  resumen.replaceChildren(nombre.cloneNode(true), ' ', precio.cloneNode(true), ' ', tiempo.cloneNode(true))
  document.querySelector('.escala').classList.toggle('hora', tiempo.dateTime === 'PT60M')
  document.querySelector('#detalle').textContent = [nombre.textContent, precio.textContent+' MXN', tiempo.textContent].join(' · ')
}

carta.addEventListener('change', actualizar)
window.addEventListener('pageshow', actualizar)
simular.addEventListener('click', () => dialogo.showModal())
document.querySelector('#volver').addEventListener('click', () => dialogo.close())
dialogo.addEventListener('close', () => simular.focus())
actualizar()
document.querySelector('aside').hidden = false
