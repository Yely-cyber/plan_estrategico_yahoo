/* =========================================================
   RENDER · Sección 06 Implementación (versión resumida)
   Objetivos 2027 · Políticas · Riesgos · Hoja de ruta
   ========================================================= */
function renderImplementacion() {
  const cont = document.getElementById("implementacion-content");
  if (!cont || typeof IMPLEMENTACION === "undefined") return;

  const { objetivos2027, politicas, riesgos, hojaDeRuta, seguimiento } = IMPLEMENTACION;

  /* ---------- 1. Objetivos anuales 2027 ---------- */
  const objetivosHTML = `
    <div class="subsection">
      <h3 class="subsection__title">Objetivos anuales 2027</h3>
      <div class="grid grid--4 goals reveal">
        ${objetivos2027
          .map(
            (g) => `
          <article class="card goal">
            <header class="goal__head">
              <span class="icon-box">${icono(g.icono)}</span>
              <h4>${g.eje}</h4>
            </header>
            <ul class="goal__list">
              ${g.metas.map((m) => `<li><strong>${m.valor}</strong><span>${m.texto}</span></li>`).join("")}
            </ul>
          </article>`
          )
          .join("")}
      </div>
    </div>`;

  /* ---------- 2. Políticas (pestañas) ---------- */
  const politicasHTML = `
    <div class="subsection">
      <h3 class="subsection__title">Políticas de implementación</h3>
      <div class="tabs tabs--plain reveal" data-tabs>
        <div class="tabs__list" role="tablist">
          ${politicas
            .map(
              (p, i) =>
                `<button class="tabs__btn ${i === 0 ? "is-active" : ""}" role="tab" data-tab="pol-${p.id}" aria-selected="${i === 0}">${p.titulo}</button>`
            )
            .join("")}
        </div>
        ${politicas
          .map(
            (p, i) => `
          <div class="tabs__panel ${i === 0 ? "is-active" : ""}" role="tabpanel" data-panel="pol-${p.id}">
            <div class="grid grid--3">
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
            <p class="owner-line">${icono("equipo", "icon icon--sm")} <span><b>Responsable:</b> ${p.responsable}</span></p>
          </div>`
          )
          .join("")}
      </div>
    </div>`;

  /* ---------- 3. Riesgos ---------- */
  const riesgosHTML = `
    <div class="subsection">
      <h3 class="subsection__title">Principales riesgos</h3>
      <div class="card matrix__table reveal">
        <div class="table-wrap">
          <table class="table table--risks">
            <thead>
              <tr><th>Riesgo</th><th>Impacto organizacional</th><th>Medida preventiva</th></tr>
            </thead>
            <tbody>
              ${riesgos
                .map(
                  (r) => `
                <tr>
                  <td><span class="risk__name">${icono("alerta", "icon icon--sm")} ${r.riesgo}</span></td>
                  <td class="text-muted">${r.impacto}</td>
                  <td>${r.medida}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;

  /* ---------- 4. Hoja de ruta ---------- */
  const rutaHTML = `
    <div class="subsection">
      <h3 class="subsection__title">Hoja de ruta 2027–2030</h3>
      <ol class="roadmap reveal">
        ${hojaDeRuta
          .map(
            (h) => `
          <li class="roadmap__step">
            <span class="roadmap__dot"></span>
            <span class="roadmap__year">${h.anio}</span>
            <h4>${h.titulo}</h4>
            <p>${h.texto}</p>
          </li>`
          )
          .join("")}
      </ol>
      <p class="owner-line owner-line--center">${icono("diana", "icon icon--sm")} <span><b>Seguimiento:</b> ${seguimiento}</span></p>
    </div>`;

  cont.innerHTML = objetivosHTML + politicasHTML + riesgosHTML + rutaHTML;
}