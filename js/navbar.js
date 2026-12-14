/* =========================================================
   NAVBAR · menú móvil, sombra al hacer scroll,
   enlace activo según la sección visible y animación .reveal
   ========================================================= */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const toggle = document.getElementById("navbar-toggle");
  const menu = document.getElementById("navbar-menu");
  const links = document.querySelectorAll(".navbar__link");

  // 1. Sombra cuando la página baja
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 10);
  });

  // 2. Abrir / cerrar menú en móvil
  toggle.addEventListener("click", () => {
    const abierto = menu.classList.toggle("is-open");
    toggle.classList.toggle("is-open", abierto);
    toggle.setAttribute("aria-expanded", abierto);
  });

  // Cerrar el menú al elegir una opción
  links.forEach((link) =>
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", false);
    })
  );

  // 3. Marcar el enlace de la sección que se está viendo
  const secciones = document.querySelectorAll("main section[id]");
  const observerSecciones = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) =>
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  secciones.forEach((s) => observerSecciones.observe(s));
}

// 4. Animación de aparición para elementos con la clase .reveal
//    (se llama también después de pintar cada sección desde main.js)
function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => observer.observe(el));
}