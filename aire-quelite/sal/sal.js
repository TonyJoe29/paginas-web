const get = id => document.getElementById(id);
const opciones = document.querySelectorAll('[data-caso]');
const marca = get('marca');
const pistas = {
  goteo: get('pista').textContent,
  frio: 'Indica cuándo dejó de enfriar y si aún sale aire. La causa requiere revisión.',
  instalar: 'Indica la capacidad del equipo, las medidas del espacio y el piso donde se instalaría.',
  mantener: 'Indica cuántos equipos necesitan limpieza y cuándo fue el último servicio.',
  otro: 'Describe qué notas y desde cuándo para preguntar qué servicio conviene.'
};
let caso = opciones[0];

function limpiar() {
  get('error').textContent = '';
  marca.removeAttribute('aria-invalid');
}

function editar() {
  get('resumen').hidden = true;
  get('ficha').hidden = false;
  marca.focus();
}

for (const boton of opciones) {
  boton.disabled = false;
  boton.setAttribute('aria-pressed', boton === caso);
  boton.onclick = () => {
    caso.setAttribute('aria-pressed', 'false');
    caso = boton;
    caso.setAttribute('aria-pressed', 'true');
    get('servicio').textContent = caso.querySelector('span').textContent;
    get('pista').textContent = pistas[caso.dataset.caso];
    marca.value = '';
    limpiar();
    editar();
  };
}
marca.onchange = limpiar;
get('editar').onclick = editar;
get('preparar').onclick = () => {
  if (!marca.value) {
    get('error').textContent = 'Elige una marca o indica que no la sabes.';
    marca.setAttribute('aria-invalid', 'true');
    marca.focus();
    return;
  }
  get('tipo').textContent = get('servicio').textContent;
  get('datos').textContent = caso.firstChild.textContent + ' · ' + marca.selectedOptions[0].textContent;
  get('ficha').hidden = true;
  get('resumen').hidden = false;
  get('resumen').focus();
};
