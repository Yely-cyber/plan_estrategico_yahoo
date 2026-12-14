/* =========================================================
   RENDER · Sección 05 Etapa de Decisión
   Parte 1: MPEC · Parte 2: los 4 ejes estratégicos
   ========================================================= */
function renderEjes() {
  const cont = document.getElementById("ejes-content");
  if (!cont || typeof MPEC === "undefined" || typeof EJES === "undefined" || typeof MATRICES === "undefined") return;

  cont.innerHTML = seccionMPEC() + seccionEjes();
  activarEjes(cont);
  activarMPEC(cont);
}

/* ---------------------------------------------------------
   Cálculos de la MPEC
   --------------------------------------------------------- */
function calcularMPEC() {
  const n = MPEC.estrategias.length;
  const cero = () => Array(n).fill(0);
  const bloques = [
    { nombre: "Factores externos", grupos: MATRICES.efe.grupos },
    { nombre: "Factores internos", grupos: MATRICES.efi.grupos },
  ];

  const total = cero();
  bloques.forEach((b) => {
    b.total = cero();
    b.grupos = b.grupos.map((g) => {
      const subtotal = cero();
      const filas = g.factores.map((f) => {
        const pa = MPEC.pa[f.codigo] || cero();
        const pta = pa.map((p, i) => {
          const v = Math.round(f.peso * p * 100) / 100;
          subtotal[i] += v;
          return v;
        });
        return { ...f, pa, pta };
      });
      subtotal.forEach((v, i) => (b.total[i] += v));
      return { nombre: g.nombre, filas, subtotal, peso: g.factores.reduce((s, f) => s + f.peso, 0) };
    });
    b.total.forEach((v, i) => (total[i] += v));
  });
  return { bloques, total };
}

/* ---------------------------------------------------------
   1. MPEC
   --------------------------------------------------------- */
function seccionMPEC() {
  const { estrategias, elegida, escala, interpretacion } = MPEC;
  const { bloques, total } = calcularMPEC();
  const hi = (i) => (i === elegida ? "is-main" : "");
  const celdasPar = (vals) => vals.map((v, i) => `<td colspan="2" class="num ${hi(i)}">${f2(v)}</td>`).join("");

  // Cada grupo (Oportunidades, Amenazas…) es un <tbody> desplegable:
  // cerrado solo se ve su título; abierto muestra factores y subtotal.
  const columnas = 3 + estrategias.length * 2;
  const cuerpo = bloques
    .map(
      (b) => `
      ${b.grupos
        .map(
          (g) => `
        <tbody class="mpec-group">
          <tr class="mpec-group__head">
            <td colspan="${columnas}">
              <button type="button" class="mpec-group__btn" aria-expanded="false">
                <span>${g.nombre}</span>
                <small>${g.filas.length} factores</small>
                <span class="factor__chevron" aria-hidden="true"></span>
              </button>
            </td>
          </tr>
          ${g.filas
            .map(
              (f) => `
            <tr>
              <td><span class="code">${f.codigo}</span></td>
              <td class="table__factor">${f.factor}</td>
              <td class="num">${f2(f.peso)}</td>
              ${f.pa.map((p, i) => `<td class="num ${hi(i)}">${p}</td><td class="num num--strong ${hi(i)}">${f2(f.pta[i])}</td>`).join("")}
            </tr>`
            )
            .join("")}
          <tr class="table__subtotal">
            <td colspan="2">Subtotal ${g.nombre.toLowerCase()}</td>
            <td class="num">${f2(g.peso)}</td>
            ${celdasPar(g.subtotal)}
          </tr>
        </tbody>`
        )
        .join("")}
      <tbody>
        <tr class="table__blocktotal">
          <td colspan="2">Total ${b.nombre.toLowerCase()}</td>
          <td class="num">1.00</td>
          ${celdasPar(b.total)}
        </tr>
      </tbody>`
    )
    .join("");

  return `
    <div class="subsection">
      <h3 class="subsection__title">Matriz de la Planeación Estratégica Cuantitativa (MPEC)</h3>

      <div class="card matrix__table matrix__table--full reveal">
        <div class="table-wrap">
          <table class="table table--mpc table--mpec">
            <colgroup>
              <col style="width:60px"><col><col style="width:80px">
              ${estrategias.map(() => '<col style="width:84px"><col style="width:96px">').join("")}
            </colgroup>
            <thead>
              <tr>
                <th rowspan="2">N°</th>
                <th rowspan="2">Factor clave</th>
                <th rowspan="2" class="num">Valor</th>
                ${estrategias.map((e, i) => `<th colspan="2" class="num ${hi(i)}">${e}</th>`).join("")}
              </tr>
              <tr>
                ${estrategias.map((_, i) => `<th class="num ${hi(i)}">PA</th><th class="num ${hi(i)}">PTA</th>`).join("")}
              </tr>
            </thead>
            ${cuerpo}
            <tfoot>
              <tr>
                <td colspan="2">Total puntaje de atractivo</td>
                <td class="num">2.00</td>
                ${celdasPar(total)}
              </tr>
            </tfoot>
          </table>
        </div>
        <p class="table__caption">${escala}</p>
      </div>

      <div class="card interpretation reveal">
        <h4>Interpretación</h4>
        ${interpretacion.map((p) => `<p>${p}</p>`).join("")}
      </div>
    </div>`;
}

/* ---------------------------------------------------------
   2. Ejes estratégicos: 4 tarjetas que funcionan como selector
      y un panel con el plan operativo del eje elegido
   --------------------------------------------------------- */
function seccionEjes() {
  const tarjetas = EJES.map(
    (e, i) => `
    <button class="eje-card ${i === 0 ? "is-active" : ""}" data-eje="${e.id}" aria-pressed="${i === 0}">
      <span class="eje-card__icon">${icono(e.icono)}</span>
      <span class="eje-card__body">
        <span class="eje-card__num">Eje ${i + 1}</span>
        <strong>${e.corto}</strong>
      </span>
    </button>`
  ).join("");

  const paneles = EJES.map(
    (e, i) => `
    <div class="eje-panel ${i === 0 ? "is-active" : ""}" data-panel-eje="${e.id}">
      <header class="eje-panel__head">
        <span class="icon-box icon-box--lg">${icono(e.icono)}</span>
        <h4>${e.titulo}</h4>
      </header>

      <div class="plan">
        <div class="plan__row plan__row--head" aria-hidden="true">
          <span>Objetivo estratégico</span>
          <span>Objetivos operativos y acciones</span>
          <span>Responsable</span>
          <span>Indicador</span>
        </div>
        ${e.objetivos
          .map(
            (o, n) => `
          <div class="plan__row">
            <div class="plan__goal"><span class="plan__n">${n + 1}</span>${o.objetivo}</div>
            <p class="plan__actions">${o.acciones}</p>
            <div class="plan__owner"><span class="plan__label">Responsable</span>${o.responsable}</div>
            <div class="plan__kpi"><span class="plan__label">Indicador</span>${icono("diana", "icon icon--sm")}<span>${o.indicador}</span></div>
          </div>`
          )
          .join("")}
      </div>

      <div class="card interpretation">
        <h4>Interpretación</h4>
        <p>${e.interpretacion}</p>
      </div>
    </div>`
  ).join("");

  return `
    <div class="subsection">
      <h3 class="subsection__title">Los 4 ejes estratégicos 2027–2030</h3>
      <div class="ejes-grid reveal">${tarjetas}</div>
      <div class="card eje-panels reveal">${paneles}</div>
    </div>`;
}

function activarEjes(cont) {
  const botones = cont.querySelectorAll(".eje-card");
  const paneles = cont.querySelectorAll(".eje-panel");
  botones.forEach((b) =>
    b.addEventListener("click", () => {
      botones.forEach((x) => {
        x.classList.toggle("is-active", x === b);
        x.setAttribute("aria-pressed", x === b);
      });
      paneles.forEach((p) => p.classList.toggle("is-active", p.dataset.panelEje === b.dataset.eje));
    })
  );
}

// Abre / cierra cada grupo de la MPEC
function activarMPEC(cont) {
  cont.querySelectorAll(".mpec-group__btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      const grupo = btn.closest(".mpec-group");
      const abierto = grupo.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", abierto);
    })
  );
}