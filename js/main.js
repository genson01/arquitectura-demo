(function () {
  "use strict";
  const E = window.ESTUDIO;
  const $ = (s) => document.querySelector(s);
  const enlace = (texto) => "https://wa.me/" + E.whatsapp + "?text=" + encodeURIComponent(texto);

  document.querySelectorAll("[data-wa]").forEach((a) => { a.href = enlace(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });

  // Menú del celular
  const boton = $(".menu-btn"), menu = $("#menu");
  const abrir = (si) => { menu.classList.toggle("abierto", si); boton.setAttribute("aria-expanded", si); boton.textContent = si ? "Cerrar" : "Menú"; };
  boton.addEventListener("click", () => abrir(!menu.classList.contains("abierto")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) abrir(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") abrir(false); });

  // Portada: una imagen por hora, con fundido entre una y otra
  const fotos = $("#fotos"), hora = $("#hora");
  const imagenes = E.horas.map((h, i) => {
    if (i === 3) return fotos.firstElementChild;
    const im = new Image(); im.alt = ""; im.dataset.src = "assets/img/medano-" + i + ".jpg"; fotos.append(im); return im;
  });
  const cargar = (im) => { if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } return im.decode().catch(() => {}); };
  const cargarTodas = () => imagenes.forEach(cargar);
  addEventListener("load", () => setTimeout(cargarTodas, 600));
  let pedido = 0;
  async function mostrarHora() {
    const i = Number(hora.value), h = E.horas[i], yo = ++pedido;
    $("#hora-num").textContent = h.hora; $("#hora-texto").textContent = h.texto;
    hora.setAttribute("aria-valuetext", h.hora + ". " + h.texto);
    await cargar(imagenes[i]);
    if (yo !== pedido) return;
    imagenes.forEach((im, k) => im.classList.toggle("activa", k === i));
  }
  hora.addEventListener("input", mostrarHora);
  if (Number(hora.value) !== 3) mostrarHora();

  // Obras: casa o planta
  document.querySelectorAll("[data-lamina]").forEach((l) => l.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ver]"); if (!b) return;
    const planta = b.dataset.ver === "planta";
    l.querySelector(".lamina__casa").hidden = planta;
    l.querySelector(".lamina__planta").hidden = !planta;
    l.querySelector(".lamina__norte").toggleAttribute("hidden", !planta);
    l.querySelectorAll("[data-ver]").forEach((x) => x.setAttribute("aria-pressed", x === b));
  }));

  // Consulta: arma el mensaje mientras se completa
  const form = $("#form");
  function mensaje() {
    const lugar = form.lugar.value.trim();
    return "Hola, quiero hacer " + form.tipo.value + " de unos " + $("#metros").value + " m²" + (lugar ? " en " + lugar : "") + ". " + form.terreno.value + ". ¿Podemos coordinar una charla?";
  }
  const pintar = () => { $("#metros-num").textContent = $("#metros").value + " m²"; $("#previa").textContent = mensaje(); };
  form.addEventListener("input", pintar); pintar();
  form.addEventListener("submit", (e) => { e.preventDefault(); window.open(enlace(mensaje()), "_blank", "noopener"); });
})();
