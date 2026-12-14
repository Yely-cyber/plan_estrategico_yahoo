/* =========================================================
   MAIN · punto de arranque de la página
   Cada sección tiene su función render. Si aún no existe,
   se salta, así la página funciona mientras la construimos.
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();

  const renders = [
    "renderInstitucion",
    "renderFilosofia",
    "renderAuditoria",
    "renderMatrices",
    "renderAjuste",
    "renderEjes",
    "renderImplementacion",
  ];

  renders.forEach((nombre) => {
    if (typeof window[nombre] === "function") {
      window[nombre]();
    }
  });

  initTabs();
  initLightbox();
  initReveal();
});

/* ---------------------------------------------------------
   PESTAÑAS · cualquier bloque con [data-tabs]
   --------------------------------------------------------- */
function initTabs() {
  document.querySelectorAll("[data-tabs]").forEach((tabs) => {
    const botones = tabs.querySelectorAll(".tabs__btn");
    const paneles = tabs.querySelectorAll(".tabs__panel");

    botones.forEach((btn) =>
      btn.addEventListener("click", () => {
        botones.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-selected", b === btn);
        });
        paneles.forEach((p) => {
          const activo = p.dataset.panel === btn.dataset.tab;
          p.classList.toggle("is-active", activo);
          // Aviso para quien necesite saber que su panel ya es visible (p. ej. gráficos)
          if (activo) p.dispatchEvent(new CustomEvent("tab:show"));
        });
      })
    );
  });
}

/* ---------------------------------------------------------
   VISOR DE IMÁGENES · cualquier elemento con [data-lightbox]
   --------------------------------------------------------- */
function initLightbox() {
  const box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = `
    <button class="lightbox__close" aria-label="Cerrar">&times;</button>
    <figure class="lightbox__figure">
      <img alt="">
      <figcaption></figcaption>
    </figure>`;
  document.body.appendChild(box);

  const img = box.querySelector("img");
  const caption = box.querySelector("figcaption");

  const cerrar = () => {
    box.classList.remove("is-open");
    document.body.style.overflow = "";
  };

  document.addEventListener("click", (e) => {
    const disparador = e.target.closest("[data-lightbox]");
    if (!disparador) return;
    img.src = disparador.dataset.lightbox;
    img.alt = disparador.dataset.caption || "";
    caption.textContent = disparador.dataset.caption || "";
    box.classList.add("is-open");
    document.body.style.overflow = "hidden";
  });

  box.addEventListener("click", (e) => {
    if (e.target === box || e.target.classList.contains("lightbox__close")) cerrar();
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && cerrar());
}