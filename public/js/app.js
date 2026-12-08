"use strict";
const config = window.INVITACION;
const byId = id => document.getElementById(id);
const main = byId("invitation");
const entry = byId("entrada");
const cover = byId("portada");
const music = byId("music");
const sound = byId("sound");
main.hidden = true;
music.volume = 0.3;

function updateSound() {
  const playing = !music.paused && !music.ended;
  sound.classList.toggle("playing", playing);
  sound.title = playing ? "Pausar música" : "Reproducir música";
  sound.setAttribute("aria-label", sound.title);
  sound.firstElementChild.textContent = playing ? "Ⅱ" : "♫";
}
function playMusic() {
  music.play().catch(() => {
    byId("audio-status").textContent = "Puedes iniciar la música con el botón Reproducir música.";
    updateSound();
  });
}
music.addEventListener("play", updateSound);
music.addEventListener("pause", updateSound);
sound.addEventListener("click", () => music.paused ? playMusic() : music.pause());
byId("open").addEventListener("click", event => {
  event.preventDefault();
  if (entry.classList.contains("opening")) return;
  playMusic();
  entry.classList.add("opening");
  setTimeout(() => {
    entry.hidden = true;
    main.hidden = false;
    sound.hidden = false;
    window.scrollTo({top: 0, behavior: "instant"});
    cover.focus({preventScroll: true});
    cover.classList.add("shown");
  }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1950);
});

const target = Date.parse(config.FECHA);
function tick() {
  const seconds = Math.max(0, Math.ceil((target - Date.now()) / 1000));
  if (!seconds) {
    byId("count-title").textContent = "¡Llegó nuestro gran día!";
    byId("count").hidden = true;
    return;
  }
  const values = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60, seconds % 60];
  byId("count").querySelectorAll("strong").forEach((node, index) => {
    node.textContent = String(values[index]).padStart(2, "0");
  });
}
tick();
setInterval(tick, 1000);
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    for (const item of entries) {
      if (item.isIntersecting) {
        item.target.classList.add("visible");
        observer.unobserve(item.target);
      }
    }
  }, {threshold: 0.12});
  document.querySelectorAll(".photos figure,.section h2,.parents>div,.venue,.date-card").forEach(node => observer.observe(node));
}

const form = byId("rsvp");
const fields = form.elements;
const phone = /^[1-9]\d{6,14}$/.test(config.RSVP_WHATSAPP_NUMBER) ? config.RSVP_WHATSAPP_NUMBER : "";
if (phone) {
  byId("channel").textContent = "Se abrirá WhatsApp con tu respuesta. Pulsa Enviar allí para compartirla.";
  form.querySelector("button").textContent = "Continuar en WhatsApp";
}
function syncGuests() {
  const enabled = config.PERMITIR_ACOMPANANTES && fields.asiste.value !== "No";
  fields.acompanantes.disabled = !enabled;
  fields.acompanantes.parentElement.hidden = !enabled;
}
syncGuests();
fields.asiste.addEventListener("change", syncGuests);
form.addEventListener("input", () => {
  fields.nombre.setCustomValidity("");
  fields.acompanantes.setCustomValidity("");
  byId("status").textContent = "";
  byId("manual").hidden = true;
});

function prepareResponse() {
  const guests = fields.acompanantes.disabled ? 0 : Number(fields.acompanantes.value);
  return {nombre: fields.nombre.value.trim(), asiste: fields.asiste.value === "Sí",
    acompanantes: guests, mensaje: fields.mensaje.value.trim()};
}
form.addEventListener("submit", async event => {
  event.preventDefault();
  const response = prepareResponse();
  if (!response.nombre) fields.nombre.setCustomValidity("Escribe tu nombre completo.");
  if (!Number.isSafeInteger(response.acompanantes) || response.acompanantes < 0) {
    fields.acompanantes.setCustomValidity("Escribe un número entero de acompañantes.");
  }
  if (!form.reportValidity()) return;
  const lines = ["Hola, Luis y Laura. Soy " + response.nombre + ".",
    response.asiste ? "Sí, asistiré a su boda." : "En esta ocasión no podré asistir."];
  if (response.asiste && config.PERMITIR_ACOMPANANTES) lines.push("Acompañantes: " + response.acompanantes + ".");
  if (response.mensaje) lines.push(response.mensaje);
  const message = lines.join("\n");
  if (phone) {
    window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
    byId("status").textContent = "Para entregar tu respuesta, envía el mensaje desde WhatsApp.";
    return;
  }
  try {
    await navigator.clipboard.writeText(message);
    byId("status").textContent = "Respuesta copiada. Compártela con Luis y Laura para hacerles llegar tu confirmación.";
  } catch {
    const manual = byId("manual");
    manual.hidden = false;
    manual.querySelector("textarea").value = message;
    manual.querySelector("textarea").select();
    byId("status").textContent = "Copia el texto seleccionado y compártelo con Luis y Laura.";
  }
});
