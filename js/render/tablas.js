/* =========================================================
   TABLAS · generan el HTML de las matrices a partir de los datos
   ========================================================= */

// Formato con 2 decimales: 0.48 → "0.48"
const f2 = (n) => Number(n).toFixed(2);

// Suma de pesos y de ponderados de una matriz EFE / EFI
function totalesFactores(matriz) {
  let peso = 0;
  let ponderado = 0;
  matriz.grupos.forEach((g) =>
    g.factores.forEach((f) => {
      peso += f.peso;
      ponderado += f.peso * f.cal;
    })
  );
  const calculado = Math.round(ponderado * 100) / 100;
  const total = matriz.totalReportado ?? calculado;

  if (matriz.totalReportado != null && Math.abs(calculado - matriz.totalReportado) > 0.005) {
    console.warn(
      `[${matriz.nombre}] La suma de la tabla es ${f2(calculado)} pero el total reportado es ${f2(matriz.totalReportado)}.`
    );
  }
  return { peso: Math.round(peso * 100) / 100, total, calculado };
}

/* ---------- Tabla EFE / EFI ---------- */
function tablaFactores(matriz) {
  const { peso, total } = totalesFactores(matriz);

  const filas = matriz.grupos
    .map(
      (g) => `
      <tr class="table__group"><td colspan="5">${g.nombre}</td></tr>
      ${g.factores
        .map(
          (f) => `
        <tr>
          <td><span class="code">${f.codigo}</span></td>
          <td class="table__factor">${f.factor}</td>
          <td class="num">${f2(f.peso)}</td>
          <td class="num">${f.cal}</td>
          <td class="num num--strong">${f2(f.peso * f.cal)}</td>
        </tr>`
        )
        .join("")}`
    )
    .join("");

  return `
    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr>
            <th>N°</th>
            <th>Factor crítico</th>
            <th class="num">Valor</th>
            <th class="num">Clasif.</th>
            <th class="num">Ponderado</th>
          </tr>
        </thead>
        <tbody>${filas}</tbody>
        <tfoot>
          <tr>
            <td colspan="2">Total</td>
            <td class="num">${f2(peso)}</td>
            <td class="num">–</td>
            <td class="num">${f2(total)}</td>
          </tr>
        </tfoot>
      </table>
    </div>`;
}

/* ---------- Totales de la MPC por empresa ---------- */
function totalesMPC(mpc) {
  return mpc.empresas.map((_, i) =>
    Math.round(mpc.factores.reduce((s, f) => s + f.peso * f.cal[i], 0) * 100) / 100
  );
}

/* ---------- Tabla MPC ---------- */
function tablaMPC(mpc) {
  const totales = totalesMPC(mpc);
  const pesoTotal = mpc.factores.reduce((s, f) => s + f.peso, 0);

  return `
    <div class="table-wrap">
      <table class="table table--mpc">
        <thead>
          <tr>
            <th rowspan="2">N°</th>
            <th rowspan="2">Factor crítico de éxito</th>
            <th rowspan="2" class="num">Peso</th>
            ${mpc.empresas
              .map((e, i) => `<th colspan="2" class="num ${i === 0 ? "is-main" : ""}">${e}</th>`)
              .join("")}
          </tr>
          <tr>
            ${mpc.empresas
              .map((_, i) => `<th class="num ${i === 0 ? "is-main" : ""}">C</th><th class="num ${i === 0 ? "is-main" : ""}">P</th>`)
              .join("")}
          </tr>
        </thead>
        <tbody>
          ${mpc.factores
            .map(
              (f, n) => `
            <tr>
              <td><span class="code">${n + 1}</span></td>
              <td class="table__factor">${f.factor}</td>
              <td class="num">${f2(f.peso)}</td>
              ${f.cal
                .map(
                  (c, i) => `
                <td class="num ${i === 0 ? "is-main" : ""}">${c}</td>
                <td class="num num--strong ${i === 0 ? "is-main" : ""}">${f2(f.peso * c)}</td>`
                )
                .join("")}
            </tr>`
            )
            .join("")}
        </tbody>
        <tfoot>
          <tr>
            <td colspan="2">Total</td>
            <td class="num">${f2(pesoTotal)}</td>
            ${totales.map((t, i) => `<td colspan="2" class="num ${i === 0 ? "is-main" : ""}">${f2(t)}</td>`).join("")}
          </tr>
        </tfoot>
      </table>
    </div>
    <p class="table__caption">${mpc.nota}</p>`;
}