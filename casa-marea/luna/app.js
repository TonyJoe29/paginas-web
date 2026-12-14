const byId = id => document.getElementById(id);
const form = document.querySelector('form');
const buttons = document.querySelectorAll('[data-room]');
let room;
const price = { Terraza: 2500, Patio: 1800 };
const money = n => '$' + n.toLocaleString('en-US');
const guests = byId('personas');
const nights = byId('noches');
const interest = byId('interes');
const error = byId('error');
const summary = byId('resumen');
const fields = [guests, nights, interest];
const hints = {
  personas: 'Elige si viaja una persona o dos.',
  noches: 'Elige cuántas noches, de 1 a 7.',
  interes: 'Elige entre descanso y paseo.'
};

function updateAmount() {
  const fee = price[room];
  byId('importe').textContent = nights.value
    ? money(fee) + ' × ' + nights.value + (nights.value === '1' ? ' noche' : ' noches')
      + ' = ' + money(fee * Number(nights.value)) + ' MXN · Total ilustrativo por cuarto'
    : money(fee) + ' MXN por cuarto y noche · Importe ilustrativo';
}

function clearError() {
  for (const field of fields) {
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
  }
  error.hidden = true;
}

function edit() {
  clearError();
  byId('inicio').hidden = true;
  summary.hidden = true;
  form.hidden = false;
  byId('cuarto').textContent = 'Cuarto ' + room;
  updateAmount();
  byId('cuarto').focus({ preventScroll: true });
  byId('consulta').scrollIntoView({ block: 'start' });
}

for (const button of buttons) {
  button.hidden = false;
  button.addEventListener('click', () => {
    room = button.dataset.room;
    for (const option of buttons) {
      option.setAttribute('aria-pressed', String(option === button));
      option.textContent = option === button
        ? option.dataset.room + ' · Elegido'
        : 'Elegir ' + option.dataset.room;
    }
    edit();
  });
}

form.addEventListener('change', event => {
  if (event.target.hasAttribute('aria-invalid')) clearError();
  updateAmount();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  clearError();
  const missing = fields.find(field => !field.validity.valid);
  if (missing) {
    error.textContent = hints[missing.id];
    error.hidden = false;
    missing.setAttribute('aria-invalid', 'true');
    missing.setAttribute('aria-describedby', 'error');
    missing.focus();
    return;
  }
  updateAmount();
  byId('preferencias').textContent = 'Cuarto ' + room + ' · ' + guests.value
    + (guests.value === '1' ? ' persona' : ' personas') + ' · ' + interest.value;
  byId('total').textContent = byId('importe').textContent;
  form.hidden = true;
  summary.hidden = false;
  byId('resultado').focus({ preventScroll: true });
  byId('consulta').scrollIntoView({ block: 'start' });
});

byId('editar').addEventListener('click', edit);
byId('consulta').hidden = false;
