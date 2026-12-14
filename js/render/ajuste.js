/* =========================================================
   RENDER · Sección 04 Matrices – Parte 2: Etapa de Ajuste
   FODA cruzada · PEYEA · BCG · IE · Estrategia Principal
   ========================================================= */
function renderAjuste() {
  const cont = document.getElementById("ajuste-content");
  if (!cont || typeof AJUSTE === "undefined" || typeof FODA_CRUZADA === "undefined") return;

  cont.innerHTML = `
    <div class="subsection">
      <h3 class="subsection__title">Etapa de ajuste</h3>

      <div class="tabs tabs--plain reveal" data-tabs>
        <div class="tabs__list" role="tablist">
          <button class="tabs__btn is-active" role="tab" data-tab="foda" aria-selected="true">FODA cruzada</button>
          <button class="tabs__btn" role="tab" data-tab="peyea" aria-selected="false">PEYEA</button>
          <button class="tabs__btn" role="tab" data-tab="bcg" aria-selected="false">BCG</button>
          <button class="tabs__btn" role="tab" data-tab="ie" aria-selected="false">Matriz IE</button>
          <button class="tabs__btn" role="tab" data-tab="principal" aria-selected="false">Estrategia Principal</button>
        </div>

        <div class="tabs__panel is-active" role="tabpanel" data-panel="foda">${panelFODA()}</div>
        <div class="tabs__panel" role="tabpanel" data-panel="peyea">${panelPEYEA()}</div>
        <div class="tabs__panel" role="tabpanel" data-panel="bcg">${panelBCG()}</div>
        <div class="tabs__panel" role="tabpanel" data-panel="ie">${panelIE()}</div>
        <div class="tabs__panel" role="tabpanel" data-panel="principal">${panelPrincipal()}</div>
      </div>
    </div>`;

  // Gráfico de participación: se crea al abrir la pestaña BCG
  cont.querySelector('[data-panel="bcg"]').addEventListener("tab:show", () =>
    graficoParticipacion("chart-bcg", AJUSTE.bcg)
  );

  activarFODA(cont);
}

/* ---------------------------------------------------------
   Apoyo: nombre de un factor a partir de su código (O1, F3…)
   --------------------------------------------------------- */
function nombreFactor(codigo) {
  if (typeof AUDITORIA === "undefined") return codigo;
  const todos = [
    ...AUDITORIA.externo.oportunidades,
    ...AUDITORIA.externo.amenazas,
    ...AUDITORIA.interno.fortalezas,
    ...AUDITORIA.interno.debilidades,
  ];
  return todos.find((f) => f.codigo === codigo)?.titulo || codigo;
}

const chip = (codigo) => `<span class="chip" data-code="${codigo}" data-tip="${nombreFactor(codigo)}">${codigo}</span>`;
const chips = (letra) => [1, 2, 3, 4, 5, 6].map((n) => chip(letra + n)).join("");

/* ---------------------------------------------------------
   1. FODA cruzada
   --------------------------------------------------------- */
function panelFODA() {
  const celda = (q) => `
    <div class="foda__cell">
      <h4 class="foda__title">${q.titulo}<small>${q.subtitulo}</small></h4>
      ${q.estrategias
        .map(
          (e) => `
        <div class="strategy" data-refs="${e.factores.join(" ")}">
          <span class="strategy__code">${e.codigo}</span>
          <div>
            <p>${e.texto}</p>
            <div class="strategy__refs">${e.factores.map(chip).join("")}</div>
          </div>
        </div>`
        )
        .join("")}
    </div>`;

  const { fo, fa, do: dO, da } = FODA_CRUZADA;

  return `
    <div class="foda">
      <div class="foda__corner" aria-hidden="true"></div>
      <div class="foda__head"><h4>Oportunidades (O)</h4><div class="chips">${chips("O")}</div></div>
      <div class="foda__head"><h4>Amenazas (A)</h4><div class="chips">${chips("A")}</div></div>

      <div class="foda__side"><h4>Fortalezas (F)</h4><div class="chips">${chips("F")}</div></div>
      ${celda(fo)}
      ${celda(fa)}

      <div class="foda__side"><h4>Debilidades (D)</h4><div class="chips">${chips("D")}</div></div>
      ${celda(dO)}
      ${celda(da)}
    </div>`;
}

// Al pasar sobre una estrategia se iluminan sus factores en los encabezados
function activarFODA(cont) {
  cont.querySelectorAll(".strategy").forEach((s) => {
    const refs = s.dataset.refs.split(" ");
    const tocar = (on) =>
      refs.forEach((c) =>
        cont.querySelectorAll(`.foda__head .chip[data-code="${c}"], .foda__side .chip[data-code="${c}"]`)
          .forEach((el) => el.classList.toggle("is-lit", on))
      );
    s.addEventListener("mouseenter", () => tocar(true));
    s.addEventListener("mouseleave", () => tocar(false));
  });
}

/* ---------------------------------------------------------
   2. PEYEA
   --------------------------------------------------------- */
function calcularPEYEA() {
  const d = AJUSTE.peyea.dimensiones;
  const prom = {};
  Object.keys(d).forEach((k) => {
    const total = d[k].variables.reduce((s, v) => s + v[1], 0);
    prom[k] = { total, promedio: total / d[k].variables.length };
  });
  const x = prom.fi.promedio + prom.vc.promedio;
  const y = prom.ff.promedio + prom.ea.promedio;
  const perfil = x >= 0 ? (y >= 0 ? "Intensivo" : "Competitivo") : y >= 0 ? "Conservador" : "Defensivo";
  return { prom, x, y, perfil };
}

function panelPEYEA() {
  const { dimensiones } = AJUSTE.peyea;
  const { prom, x, y, perfil } = calcularPEYEA();

  const acordeones = Object.entries(dimensiones)
    .map(
      ([k, dim]) => `
      <details class="dim">
        <summary>
          <span class="dim__name">${dim.nombre}</span>
          <span class="dim__stats">Total <b>${prom[k].total}</b> · Promedio <b>${f2(prom[k].promedio)}</b></span>
          <span class="factor__chevron" aria-hidden="true"></span>
        </summary>
        <ul class="dim__list">
          ${dim.variables.map(([n, v]) => `<li><span>${n}</span><b>${v}</b></li>`).join("")}
        </ul>
      </details>`
    )
    .join("");

  return `
    <div class="matrix matrix--even">
      <div class="matrix__side">
        <div class="dims">${acordeones}</div>

        <div class="card interpretation">
          <h4>Interpretación</h4>
          <p>${AJUSTE.peyea.interpretacion}</p>
        </div>
      </div>

      <div class="matrix__side">
        <div class="card chart-card">
          <h4 class="chart-card__title">Posición estratégica de Yahoo</h4>
          ${graficoPEYEA(x, y, perfil)}
        </div>
      </div>
    </div>`;
}

// Plano cartesiano en SVG (de -6 a 6 en ambos ejes)
function graficoPEYEA(x, y, perfil) {
  const S = 360, C = S / 2, U = 26; // tamaño, centro, píxeles por unidad
  const px = (v) => C + v * U;
  const py = (v) => C - v * U;

  let grid = "";
  for (let i = -6; i <= 6; i++) {
    if (i === 0) continue;
    grid += `<line x1="${px(i)}" y1="${py(-6)}" x2="${px(i)}" y2="${py(6)}" class="peyea__grid"/>`;
    grid += `<line x1="${px(-6)}" y1="${py(i)}" x2="${px(6)}" y2="${py(i)}" class="peyea__grid"/>`;
    if (i % 2 === 0) {
      grid += `<text x="${px(i)}" y="${C + 14}" class="peyea__tick" text-anchor="middle">${i}</text>`;
      grid += `<text x="${C - 6}" y="${py(i) + 4}" class="peyea__tick" text-anchor="end">${i}</text>`;
    }
  }

  // Cuadrante resaltado según el perfil
  const zonas = {
    Intensivo: [C, py(6)],
    Conservador: [px(-6), py(6)],
    Defensivo: [px(-6), C],
    Competitivo: [C, C],
  };
  const [zx, zy] = zonas[perfil];
  const lado = 6 * U;

  return `
    <svg viewBox="0 0 ${S} ${S}" class="peyea" role="img" aria-label="Plano PEYEA: Yahoo en (${f2(x)}; ${f2(y)}), perfil ${perfil}">
      <rect x="${zx}" y="${zy}" width="${lado}" height="${lado}" class="peyea__zone"/>
      ${grid}
      <line x1="${px(-6)}" y1="${C}" x2="${px(6)}" y2="${C}" class="peyea__axis"/>
      <line x1="${C}" y1="${py(-6)}" x2="${C}" y2="${py(6)}" class="peyea__axis"/>

      <text x="${C}" y="12" class="peyea__axislabel" text-anchor="middle">FF</text>
      <text x="${C}" y="${S - 2}" class="peyea__axislabel" text-anchor="middle">EA</text>
      <text x="${S - 4}" y="${C - 6}" class="peyea__axislabel" text-anchor="end">FI</text>
      <text x="4" y="${C - 6}" class="peyea__axislabel">VC</text>

      <text x="${px(3)}" y="${py(4.6)}" class="peyea__quad ${perfil === "Intensivo" ? "is-on" : ""}" text-anchor="middle">INTENSIVO</text>
      <text x="${px(-3)}" y="${py(4.6)}" class="peyea__quad ${perfil === "Conservador" ? "is-on" : ""}" text-anchor="middle">CONSERVADOR</text>
      <text x="${px(-3)}" y="${py(-4.9)}" class="peyea__quad ${perfil === "Defensivo" ? "is-on" : ""}" text-anchor="middle">DEFENSIVO</text>
      <text x="${px(3)}" y="${py(-4.9)}" class="peyea__quad ${perfil === "Competitivo" ? "is-on" : ""}" text-anchor="middle">COMPETITIVO</text>

      <line x1="${C}" y1="${C}" x2="${px(x)}" y2="${py(y)}" class="peyea__vector"/>
      <circle cx="${px(x)}" cy="${py(y)}" r="6" class="peyea__point"/>
      <text x="${px(x) + 10}" y="${py(y) + 20}" class="peyea__pointlabel">Yahoo (${f2(x)} ; ${f2(y)})</text>
    </svg>`;
}

/* ---------------------------------------------------------
   3. BCG
   --------------------------------------------------------- */
function panelBCG() {
  const { participacion, crecimiento, cuadrante, interpretacion } = AJUSTE.bcg;
  const yahoo = participacion.find((p) => p[0] === "Yahoo")[1];
  const lider = participacion[0];
  const prm = yahoo / lider[1];

  // Posición del punto: PRM de 1.0 (izquierda) a 0.0 (derecha); crecimiento de +20 % (arriba) a -20 % (abajo)
  const left = Math.min(96, Math.max(4, (1 - Math.min(prm, 1)) * 100));
  const top = Math.min(96, Math.max(4, ((20 - crecimiento) / 40) * 100));

  return `
    <div class="matrix matrix--even">
      <!-- Izquierda: gráfico de barras + interpretación -->
      <div class="matrix__side">
        <div class="card chart-card">
          <h4 class="chart-card__title">Participación en el mercado digital (%)</h4>
          <div class="chart-box chart-box--bcg"><canvas id="chart-bcg" role="img" aria-label="Participación de mercado de Yahoo frente a sus competidores"></canvas></div>
        </div>

        <div class="card interpretation">
          <h4>Interpretación · ${cuadrante}</h4>
          ${interpretacion.map((p) => `<p>${p}</p>`).join("")}
        </div>
      </div>

      <!-- Derecha: PRM + matriz de cuatro cuadrantes -->
      <div class="matrix__side">
        <div class="card formula">
          <span class="result__label">Participación relativa de mercado (PRM)</span>
          <div class="formula__eq">
            <span>PRM =</span>
            <span class="formula__frac"><span>Participación de Yahoo</span><span>Participación del líder</span></span>
            <span>=</span>
            <span class="formula__frac"><span>${yahoo}</span><span>${lider[1]}</span></span>
            <span>=</span>
            <strong>${prm.toFixed(4)}</strong>
          </div>
          <p class="text-muted">Tasa de crecimiento de la industria: <b>${crecimiento} %</b></p>
        </div>

        <div class="card chart-card">
          <h4 class="chart-card__title">Ubicación de Yahoo en la matriz BCG</h4>
          <div class="bcg">
            <div class="bcg__xlabel">Participación relativa de mercado</div>
            <div class="bcg__xticks"><span>1.0</span><span>0.50</span><span>0.0</span></div>
            <div class="bcg__ylabel">Crecimiento de la industria</div>
            <div class="bcg__yticks"><span>+20 %</span><span>0 %</span><span>−20 %</span></div>
            <div class="bcg__grid">
              <div class="bcg__q">II. Estrellas</div>
              <div class="bcg__q is-current">I. Interrogantes</div>
              <div class="bcg__q">III. Vacas lecheras</div>
              <div class="bcg__q">IV. Perros</div>
              <div class="bcg__dot" style="left:${left}%; top:${top}%"><span>Yahoo</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

/* ---------------------------------------------------------
   4. Matriz IE
   --------------------------------------------------------- */
function panelIE() {
  const efi = totalesFactores(MATRICES.efi).total;
  const efe = totalesFactores(MATRICES.efe).total;
  const { interpretacion, estrategias } = AJUSTE.ie;

  return `
    <div class="matrix matrix--even matrix--ie">
      <!-- Izquierda: matriz IE -->
      <div class="card chart-card">
        <h4 class="chart-card__title">Matriz Interna-Externa</h4>
        ${matrizIE(efi, efe)}
      </div>

      <!-- Derecha: líneas estratégicas -->
      <div class="matrix__side ie-lines">
        ${estrategias
          .map(
            (e, i) => `
          <div class="card line-card">
            <div class="line-card__inner">
              <span class="line-card__num">${i + 1}</span>
              <div>
                <h4>${e.nombre}</h4>
                <ul>${e.acciones.map((a) => `<li>${a}</li>`).join("")}</ul>
              </div>
            </div>
          </div>`
          )
          .join("")}
      </div>
    </div>

    <!-- Abajo: interpretación a todo el ancho -->
    <div class="card interpretation">
      <h4>Interpretación</h4>
      <p>${interpretacion}</p>
    </div>`;
}

/* ---------------------------------------------------------
   5. Matriz de la Estrategia Principal
   --------------------------------------------------------- */
function panelPrincipal() {
  const { cuadrante, cuadrantes, interpretacion } = AJUSTE.principal;

  const tarjeta = (id) => `
    <div class="gs__q ${id === cuadrante ? "is-current" : ""}">
      <h4>${cuadrantes[id].titulo}${id === cuadrante ? '<span class="gs__badge">Yahoo</span>' : ""}</h4>
      <ol>${cuadrantes[id].estrategias.map((e) => `<li>${e}</li>`).join("")}</ol>
    </div>`;

  return `
    <div class="matrix matrix--wide">
      <div class="card chart-card">
        <div class="gs">
          <span class="gs__axis gs__axis--top">Crecimiento rápido del mercado</span>
          <span class="gs__axis gs__axis--bottom">Crecimiento lento del mercado</span>
          <span class="gs__axis gs__axis--left">Posición competitiva débil</span>
          <span class="gs__axis gs__axis--right">Posición competitiva fuerte</span>
          <div class="gs__grid">
            ${tarjeta("II")}${tarjeta("I")}${tarjeta("III")}${tarjeta("IV")}
          </div>
        </div>
      </div>

      <div class="card interpretation">
        <h4>Interpretación</h4>
        ${interpretacion.map((p) => `<p>${p}</p>`).join("")}
      </div>
    </div>`;
}