/* =========================================================
   RENDER · Sección 02 Filosofía
   ========================================================= */
function renderFilosofia() {
  const cont = document.getElementById("filosofia-content");
  if (!cont || typeof FILOSOFIA === "undefined") return;

  const { mision, vision, valores, politicas } = FILOSOFIA;

  /* ---------- 1. Misión y visión ---------- */
  const mvHTML = `
    <div class="subsection">
      <div class="grid grid--2">
        <article class="card statement reveal">
          <span class="icon-box icon-box--lg">${icono("diana")}</span>
          <h3>Misión</h3>
          <p>${mision}</p>
        </article>
        <article class="card statement reveal">
          <span class="icon-box icon-box--lg">${icono("ojo")}</span>
          <h3>Visión</h3>
          <p>${vision}</p>
        </article>
      </div>
    </div>`;

  /* ---------- 2. Valores ---------- */
  const valoresHTML = `
    <div class="subsection">
      <h3 class="subsection__title">Valores corporativos</h3>
      <div class="grid grid--5">
        ${valores
          .map(
            (v) => `
          <article class="card value reveal">
            <span class="icon-box">${icono(v.icono)}</span>
            <h4>${v.nombre}</h4>
            <p>${v.descripcion}</p>
          </article>`
          )
          .join("")}
      </div>
    </div>`;

  /* ---------- 3. Políticas (pestañas) ---------- */
  const politicasHTML = `
    <div class="subsection">
      <h3 class="subsection__title">Políticas institucionales</h3>
      <div class="tabs reveal" data-tabs>
        <div class="tabs__list" role="tablist">
          ${politicas
            .map(
              (p, i) => `
            <button class="tabs__btn ${i === 0 ? "is-active" : ""}" role="tab" data-tab="${p.id}" aria-selected="${i === 0}">
              ${icono(p.icono, "icon icon--sm")} ${p.titulo}
            </button>`
            )
            .join("")}
        </div>
        ${politicas
          .map(
            (p, i) => `
          <div class="tabs__panel ${i === 0 ? "is-active" : ""}" role="tabpanel" data-panel="${p.id}">
            <p class="tabs__intro">${p.intro}</p>
            <div class="grid grid--auto">
              ${p.items
                .map(
                  (it) => `
                <div class="policy-item">
                  <h5>${it.titulo}</h5>
                  <p>${it.texto}</p>
                </div>`
                )
                .join("")}
            </div>
          </div>`
          )
          .join("")}
      </div>
    </div>`;

  cont.innerHTML = mvHTML + valoresHTML + politicasHTML;
}