const porId = id => document.getElementById(id);
const marca = porId('marca');
const casos = document.querySelectorAll('[data-caso]');
const consejos = {
  goteo: 'Indica dónde cae el agua y desde cuándo gotea.',
  frio: 'Indica desde cuándo dejó de enfriar y si sale aire. No hace falta conocer la causa.',
  instalar: 'Prepara la capacidad del equipo y describe el espacio donde quieres instalarlo.',
  mantener: 'Anota cuántos equipos tienes y cuándo fue la última revisión, si lo recuerdas.'
};

function enfocar(elemento) {
  elemento.focus({preventScroll:true});
  elemento.closest('aside').scrollIntoView({block:'nearest'});
}

function limpiar() {
  porId('error').textContent = '';
  marca.removeAttribute('aria-invalid');
}

function editar() {
  porId('resumen').hidden = true;
  porId('ficha').hidden = false;
  limpiar();
  enfocar(marca);
}

for (const boton of casos) {
  boton.disabled = false;
  boton.setAttribute('aria-pressed', 'false');
  boton.onclick = () => {
    for (const otro of casos) otro.setAttribute('aria-pressed', String(otro === boton));
    porId('arte').hidden = true;
    porId('servicio').textContent = boton.querySelector('strong').textContent;
    porId('servicio').dataset.caso = boton.dataset.caso;
    porId('consejo').textContent = consejos[boton.dataset.caso];
    marca.value = '';
    editar();
  };
}

marca.onchange = limpiar;
porId('editar').onclick = editar;
porId('preparar').onclick = () => {
  if (!marca.value) {
    marca.setAttribute('aria-invalid','true');
    porId('error').textContent = 'Elige una marca o selecciona «No la sé».';
    enfocar(marca);
    return;
  }
  const resumen = porId('resumen');
  const equipo = marca.value === 'desconocida' ? 'marca desconocida' : marca.selectedOptions[0].text;
  resumen.querySelector('h2').textContent = porId('servicio').textContent;
  const servicio = porId('servicio').textContent.toLowerCase();
  const caso = porId('servicio').dataset.caso;
  const detalle = {goteo: ' Gotea por dentro.', frio: ' No enfría.'}[caso] || '';
  porId('mensaje').textContent = `Hola, quisiera cotizar el servicio de ${servicio} para un minisplit de ${equipo}.${detalle} ¿Qué incluye y cuánto costaría?`;
  porId('ficha').hidden = true;
  resumen.hidden = false;
  enfocar(resumen);
};
