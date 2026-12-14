/* =========================================================
   RENDER · Sección 04 Matrices
   Parte 1: EFE, EFI y MPC (pestañas)
   Parte 2 (siguiente paso): FODA cruzada, PEYEA, BCG, IE, E. Principal
   ========================================================= */
function renderMatrices() {
  const cont = document.getElementById("matrices-content");
  if (!cont || typeof MATRICES === "undefined") return;

  const { efe, efi, mpc } = MATRICES;

  // Barra de escala 1 a 4 con el puntaje y la marca del promedio (2.50)
  const escala = (valor) => {
    const pos = ((valor - 1) / 3) * 100;
    const prom = ((2.5 - 1) / 3) * 100;
    return `
      <div class="scale">
        <div class="scale__track">
          <div class="scale__fill" style="width:${pos}%"></div>
          <span class="scale__avg" style="left:${prom}%"><em>Promedio 2.50</em></span>
          <span class="scale__marker" style="left:${pos}%"></span>
        </div>
        <div class="scale__labels"><span>1.00</span><span>2.00</span><span>3.00</span><span>4.00</span></div>
      </div>`;
  };

  // Panel de EFE o EFI: tabla a todo el ancho y, debajo, puntaje + interpretación
  const panelFactores = (m) => {
    const { total } = totalesFactores(m);
    return `
      <div class="card matrix__table matrix__table--full">${tablaFactores(m)}</div>

      <div class="matrix matrix--summary">
        <div class="card score">
          <span class="score__label">Puntaje ponderado total</span>
          <div class="score__value">${f2(total)}<small>/ 4.00</small></div>
          ${escala(total)}
          <p class="score__reading">${m.lectura}</p>
        </div>

        <div class="card interpretation">
          <h4>Interpretación</h4>
          <p>${m.interpretacion}</p>
        </div>
      </div>`;
  };

  // Panel de la MPC
  const panelMPC = (m) => `
    <div class="card matrix__table matrix__table--full">${tablaMPC(m)}</div>

    <div class="matrix matrix--mpc">
      <div class="card chart-card">
        <h4 class="chart-card__title">Puntaje ponderado total por empresa</h4>
        <div class="chart-box"><canvas id="chart-mpc" aria-label="Puntaje total de Yahoo, Google y Microsoft" role="img"></canvas></div>
      </div>
      <div class="card interpretation">
        <h4>Interpretación</h4>
        ${m.interpretacion.map((p) => `<p>${p}</p>`).join("")}
      </div>
    </div>`;

  cont.innerHTML = `
    <div class="subsection">
      <h3 class="subsection__title">Aportación de la información</h3>

      <div class="tabs tabs--plain reveal" data-tabs>
        <div class="tabs__list" role="tablist">
          <button class="tabs__btn is-active" role="tab" data-tab="efe" aria-selected="true">Matriz EFE</button>
          <button class="tabs__btn" role="tab" data-tab="efi" aria-selected="false">Matriz EFI</button>
          <button class="tabs__btn" role="tab" data-tab="mpc" aria-selected="false">Perfil Competitivo (MPC)</button>
        </div>

        <div class="tabs__panel is-active" role="tabpanel" data-panel="efe">${panelFactores(efe)}</div>
        <div class="tabs__panel" role="tabpanel" data-panel="efi">${panelFactores(efi)}</div>
        <div class="tabs__panel" role="tabpanel" data-panel="mpc">${panelMPC(mpc)}</div>
      </div>
    </div>`;

  // El gráfico de la MPC se crea cuando su pestaña se hace visible
  // (Chart.js no puede medir un canvas oculto).
  const crear = {
    mpc: () => graficoMPC("chart-mpc", mpc),
  };
  cont.querySelectorAll(".tabs__panel").forEach((panel) =>
    panel.addEventListener("tab:show", () => crear[panel.dataset.panel]?.())
  );
}