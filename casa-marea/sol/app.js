"use strict";

const pages = [...document.querySelectorAll("article")];
const routes = document.querySelectorAll("header a");
const form = document.querySelector("form");
const room = document.querySelector("#cuarto");
const people = document.querySelector("#personas");
const nights = document.querySelector("#noches");
const interest = document.querySelector("#interes");
const total = document.querySelector("#total");
const error = document.querySelector("#error");
const summary = document.querySelector("#resumen");
const rates = { Patio: 1800, Terraza: 2500 };

function showPage(focus = true) {
  const page = pages.find(item => "#" + item.id === location.hash) || pages[0];
  for (const item of pages) item.hidden = item !== page;
  for (const link of routes) {
    if (link.hash === "#" + page.id) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  if (focus) {
    const heading = page.querySelector("h1, .copy > h2, form:not([hidden]) h2, section:not([hidden]) h2");
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function estimate() {
  if (!room.value) return "Elige una habitación para ver el precio.";
  const rate = rates[room.value];
  const money = value => "$" + value.toLocaleString("es-MX") + " MXN";
  if (!nights.value) return money(rate) + " por noche.";
  return "Total ilustrativo de hospedaje · " + money(rate * Number(nights.value));
}

function updateForm() {
  total.textContent = estimate();
  error.textContent = "";
  for (const field of form.querySelectorAll("select")) {
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
  }
}

function edit() {
  summary.hidden = true;
  form.hidden = false;
  updateForm();
}

function selectRoom(button) {
  room.value = button.dataset.room;
  edit();
}

for (const button of document.querySelectorAll("[data-room]")) {
  button.addEventListener("click", () => {
    selectRoom(button);
    location.hash = "consulta";
  });
}

document.querySelector("header .action").addEventListener("click", () => {
  const button = document.querySelector("article:not([hidden]) [data-room]");
  if (button) selectRoom(button);
});

form.addEventListener("change", updateForm);
form.addEventListener("submit", event => {
  event.preventDefault();
  const missing = form.querySelector("select:invalid");
  if (missing) {
    const messages = {
      cuarto: "Elige Patio o Terraza para continuar.",
      personas: "Indica si viaja una persona o dos.",
      noches: "Elige entre una y siete noches.",
      interes: "Elige Descanso o Paseo para completar tu consulta."
    };
    error.textContent = messages[missing.id];
    missing.setAttribute("aria-invalid", "true");
    missing.setAttribute("aria-describedby", "error");
    missing.focus();
    return;
  }
  const guests = people.value === "1" ? "1 persona" : "2 personas";
  const stay = nights.value === "1" ? "1 noche" : nights.value + " noches";
  document.querySelector("#detalle").textContent =
    [room.value, guests, stay, interest.value].join(" · ") + ". " + estimate() + ".";
  document.querySelector("#plan").textContent = interest.value === "Descanso"
    ? "Una idea para empezar despacio. Lleva tu café " +
      (room.value === "Patio" ? "al patio compartido." : "a tu terraza privada.")
    : "Con el café de la mañana, cuéntale a tu anfitrión qué te gustaría conocer y armen juntos un paseo.";
  form.hidden = true;
  summary.hidden = false;
  summary.querySelector("h2").focus();
});

document.querySelector("#modificar").addEventListener("click", () => {
  edit();
  room.focus();
});
document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  document.querySelector("#contenido").focus();
});
window.addEventListener("hashchange", () => showPage());
updateForm();
showPage(false);
document.documentElement.classList.add("ready");
