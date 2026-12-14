/* =========================================================
   MATRIZ IE (Interna-Externa) · cuadrícula 3×3
   Eje X = EFI (de 4.0 a la izquierda a 1.0 a la derecha)
   Eje Y = EFE (de 4.0 arriba a 1.0 abajo)
   ========================================================= */
function matrizIE(efi, efe) {
  // Región de cada celda
  const REGION = {
    I: "crecer", II: "crecer", IV: "crecer",
    III: "conservar", V: "conservar", VII: "conservar",
    VI: "cosechar", VIII: "cosechar", IX: "cosechar",
  };
  const celdas = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

  // Cuadrante donde cae Yahoo
  const col = efi >= 3 ? 0 : efi >= 2 ? 1 : 2;
  const fila = efe >= 3 ? 0 : efe >= 2 ? 1 : 2;
  const actual = celdas[fila * 3 + col];

  // Posición exacta del punto dentro de la cuadrícula (en %)
  const x = ((4 - efi) / 3) * 100;
  const y = ((4 - efe) / 3) * 100;

  return `
    <div class="ie">
      <div class="ie__corner">EFE ↓ · EFI →</div>
      <div class="ie__colhead">Sólido<small>3.0 a 4.0</small></div>
      <div class="ie__colhead">Promedio<small>2.0 a 2.99</small></div>
      <div class="ie__colhead">Débil<small>1.0 a 1.99</small></div>

      <div class="ie__rowhead">Alto<small>3.0 a 4.0</small></div>
      <div class="ie__rowhead" style="grid-row:3">Medio<small>2.0 a 2.99</small></div>
      <div class="ie__rowhead" style="grid-row:4">Bajo<small>1.0 a 1.99</small></div>

      <div class="ie__grid">
        ${celdas
          .map(
            (c) => `<div class="ie__cell ie__cell--${REGION[c]} ${c === actual ? "is-current" : ""}"><span>${c}</span></div>`
          )
          .join("")}
        <div class="ie__dot" style="left:${x}%; top:${y}%">
          <span class="ie__label">Yahoo<small>(${f2(efi)} ; ${f2(efe)})</small></span>
        </div>
      </div>
    </div>

    <ul class="legend">
      <li><span class="legend__swatch ie__cell--crecer"></span>Crecer y construir</li>
      <li><span class="legend__swatch ie__cell--conservar"></span>Conservar y mantener</li>
      <li><span class="legend__swatch ie__cell--cosechar"></span>Cosechar o desinvertir</li>
    </ul>`;
}