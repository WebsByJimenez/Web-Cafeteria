const menu = document.getElementById("menu-final");
const escritorio = window.matchMedia("(width >= 1100px)");

/* Para plegar el menú al pulsar sobre una sección */
menu.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (menu.matches(":popover-open")) menu.hidePopover();
  });
});

/* Cierra el popover si se pasa a ancho de escritorio */
escritorio.addEventListener("change", (e) => {
  if (e.matches && menu.matches(":popover-open")) {
    menu.hidePopover();
  }
});

/* Carrusel del header (solo existe en index.html) */
const carrusel = document.querySelector(".carrusel");
if (carrusel) iniciarCarrusel();

function iniciarCarrusel() {
  const slides = document.querySelectorAll(".carrusel-img");
  const puntos = document.querySelector(".carrusel-puntos");
  const INTERVALO = 5000; /* milisegundos que se ve cada imagen */
  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");
  let actual = 0;
  let temporizador;

  slides.forEach((_, i) => {
    const punto = document.createElement("button");
    punto.type = "button";
    punto.className = "carrusel-punto";
    punto.setAttribute("aria-label", `Ver imagen ${i + 1}`);
    punto.addEventListener("click", () => mostrar(i));
    puntos.append(punto);
  });

  function mostrar(indice) {
    actual = (indice + slides.length) % slides.length;
    slides.forEach((img, i) => img.classList.toggle("activa", i === actual));
    puntos
      .querySelectorAll(".carrusel-punto")
      .forEach((p, i) => p.classList.toggle("activo", i === actual));
    programar();
  }

  /* Cambio automático */
  function detener() {
    clearTimeout(temporizador);
  }

  function programar() {
    detener();
    /* No avanza solo si hay ratón encima, foco de teclado dentro, pestaña oculta o el usuario pidió menos movimiento */
    const enPausa = carrusel.matches(":hover, :has(:focus-visible)");
    if (enPausa || document.hidden || sinMovimiento.matches) return;
    temporizador = setTimeout(() => mostrar(actual + 1), INTERVALO);
  }

  carrusel.addEventListener("mouseenter", detener);
  carrusel.addEventListener("mouseleave", programar);
  carrusel.addEventListener("focusin", programar);
  carrusel.addEventListener("focusout", () => setTimeout(programar));
  document.addEventListener("visibilitychange", programar);

  document.querySelector(".carrusel-prev").addEventListener("click", () => mostrar(actual - 1));
  document.querySelector(".carrusel-next").addEventListener("click", () => mostrar(actual + 1));

  mostrar(0);
}

/* Toast de aviso de botones inactivos */
const toast = document.createElement("div");
toast.className = "toast";
toast.setAttribute("role", "status"); /* los lectores de pantalla lo leen al aparecer */
document.body.append(toast);

let temporizadorToast;

document.querySelectorAll(".visita-cta").forEach((boton) => {
  boton.addEventListener("click", (e) => {
    e.preventDefault();
    toast.textContent = "Demo: el botón «Cómo llegar» no enlaza a una ubicación real.";
    toast.classList.add("visible");
    clearTimeout(temporizadorToast);
    temporizadorToast = setTimeout(() => toast.classList.remove("visible"), 3000);
  });
});
