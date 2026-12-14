/* =========================================================
   RENDER · Sección 03 Auditoría
   Pestañas: Análisis externo (O/A) e interno (F/D).
   Cada factor es un acordeón (<details>) que se despliega.
   ========================================================= */
function renderAuditoria() {
  const cont = document.getElementById("auditoria-content");
  if (!cont || typeof AUDITORIA === "undefined") return;

  const { externo, interno } = AUDITORIA;

  // Columna con encabezado + lista de factores
  const columna = (titulo, iconoNombre, tipo, items) => `
    <div class="factor-col factor-col--${tipo}">
      <header class="factor-col__head">
        <span class="factor-col__icon">${icono(iconoNombre)}</span>
        <h4>${titulo}</h4>
        <span class="factor-col__count">${items.length}</span>
      </header>
      <div class="factor-list">
        ${items
          .map(
            (f) => `
          <details class="factor">
            <summary>
              <span class="factor__code">${f.codigo}</span>
              <span class="factor__title">${f.titulo}</span>
              <span class="factor__chevron" aria-hidden="true"></span>
            </summary>
            <p class="factor__text">${f.texto}</p>
          </details>`
          )
          .join("")}
      </div>
    </div>`;

  cont.innerHTML = `
    <div class="tabs tabs--plain reveal" data-tabs>
      <div class="tabs__list" role="tablist">
        <button class="tabs__btn is-active" role="tab" data-tab="externo" aria-selected="true">
          ${icono("mundo", "icon icon--sm")} Análisis externo
        </button>
        <button class="tabs__btn" role="tab" data-tab="interno" aria-selected="false">
          ${icono("edificio", "icon icon--sm")} Análisis interno
        </button>
      </div>

      <div class="tabs__panel is-active" role="tabpanel" data-panel="externo">
        <div class="grid grid--2">
          ${columna("Oportunidades", "sube", "pos", externo.oportunidades)}
          ${columna("Amenazas", "alerta", "neg", externo.amenazas)}
        </div>
      </div>

      <div class="tabs__panel" role="tabpanel" data-panel="interno">
        <div class="grid grid--2">
          ${columna("Fortalezas", "escudo", "pos", interno.fortalezas)}
          ${columna("Debilidades", "baja", "neg", interno.debilidades)}
        </div>
      </div>
    </div>`;
}