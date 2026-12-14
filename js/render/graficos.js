/* =========================================================
   GRÁFICOS · Chart.js (se carga desde CDN en index.html)
   Colores validados para daltonismo: morado oscuro + morado claro.
   ========================================================= */
const COLOR_PRINCIPAL = "#5f01d1";   // Oportunidades / Fortalezas / Yahoo
const COLOR_SECUNDARIO = "#a58fe0";  // Amenazas / Debilidades / competidores
const COLOR_TEXTO = "#5c5870";
const COLOR_GRID = "#ece8f5";

// Guarda los gráficos creados para no duplicarlos
const GRAFICOS = {};

function configurarChart() {
  if (typeof Chart === "undefined") return false;
  Chart.defaults.font.family = '"Inter", system-ui, sans-serif';
  Chart.defaults.font.size = 12;
  Chart.defaults.color = COLOR_TEXTO;
  Chart.defaults.plugins.tooltip.backgroundColor = "#1d1b26";
  Chart.defaults.plugins.tooltip.padding = 10;
  Chart.defaults.plugins.tooltip.cornerRadius = 8;
  return true;
}

/* ---------- Barras horizontales: valor ponderado por factor (EFE / EFI) ---------- */
function graficoFactores(canvasId, matriz) {
  if (GRAFICOS[canvasId] || !configurarChart()) return;
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const [g1, g2] = matriz.grupos;
  const todos = [...g1.factores, ...g2.factores];
  const etiquetas = todos.map((f) => f.codigo);

  // Dos series que no se agrupan (grouped:false) para que cada barra quede en su fila
  const serie = (grupo, color) => ({
    label: grupo.nombre,
    data: todos.map((f) => (grupo.factores.includes(f) ? +(f.peso * f.cal).toFixed(2) : null)),
    backgroundColor: color,
    borderRadius: 4,
    borderSkipped: "start",
    barThickness: 14,
    grouped: false,
  });

  GRAFICOS[canvasId] = new Chart(canvas, {
    type: "bar",
    data: {
      labels: etiquetas,
      datasets: [serie(g1, COLOR_PRINCIPAL), serie(g2, COLOR_SECUNDARIO)],
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "top",
          align: "start",
          labels: { usePointStyle: true, pointStyle: "rectRounded", boxWidth: 10, padding: 16 },
        },
        tooltip: {
          filter: (item) => item.raw !== null,
          callbacks: {
            title: (items) => {
              const f = todos[items[0].dataIndex];
              return `${f.codigo} · ${f.factor}`;
            },
            label: (item) => {
              const f = todos[item.dataIndex];
              return ` ${f2(f.peso)} × ${f.cal} = ${f2(item.raw)}`;
            },
          },
        },
      },
      scales: {
        x: {
          beginAtZero: true,
          max: 0.5,
          grid: { color: COLOR_GRID },
          border: { display: false },
          ticks: { stepSize: 0.1 },
          title: { display: true, text: "Valor ponderado" },
        },
        y: {
          grid: { display: false },
          border: { display: false },
          ticks: { font: { weight: 600 } },
        },
      },
    },
  });
}

/* ---------- Barras: puntaje total de cada empresa (MPC) ---------- */
function graficoMPC(canvasId, mpc) {
  if (GRAFICOS[canvasId] || !configurarChart()) return;
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const totales = totalesMPC(mpc);

  // Plugin pequeño: escribe el valor al final de cada barra
  const etiquetaValor = {
    id: "etiquetaValor",
    afterDatasetsDraw(chart) {
      const { ctx } = chart;
      chart.getDatasetMeta(0).data.forEach((barra, i) => {
        ctx.save();
        ctx.fillStyle = "#1d1b26";
        ctx.font = '700 13px "Inter", sans-serif';
        ctx.textBaseline = "middle";
        ctx.fillText(f2(totales[i]), barra.x + 8, barra.y);
        ctx.restore();
      });
    },
  };

  GRAFICOS[canvasId] = new Chart(canvas, {
    type: "bar",
    data: {
      labels: mpc.empresas,
      datasets: [
        {
          label: "Puntaje ponderado total",
          data: totales,
          backgroundColor: mpc.empresas.map((_, i) => (i === 0 ? COLOR_PRINCIPAL : COLOR_SECUNDARIO)),
          borderRadius: 4,
          borderSkipped: "start",
          barThickness: 22,
        },
      ],
    },
    plugins: [etiquetaValor],
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { right: 40 } },
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (item) => ` Puntaje total: ${f2(item.raw)}` } },
      },
      scales: {
        x: {
          beginAtZero: true,
          max: 4,
          grid: { color: COLOR_GRID },
          border: { display: false },
          ticks: { stepSize: 1 },
        },
        y: {
          grid: { display: false },
          border: { display: false },
          ticks: { font: { weight: 600, size: 13 } },
        },
      },
    },
  });
}

/* ---------- Barras: participación de mercado (BCG) ---------- */
function graficoParticipacion(canvasId, bcg) {
  if (GRAFICOS[canvasId] || !configurarChart()) return;
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const nombres = bcg.participacion.map((p) => p[0]);
  const valores = bcg.participacion.map((p) => p[1]);

  const etiquetaValor = {
    id: "etiquetaParticipacion",
    afterDatasetsDraw(chart) {
      const { ctx } = chart;
      chart.getDatasetMeta(0).data.forEach((barra, i) => {
        ctx.save();
        ctx.fillStyle = "#1d1b26";
        ctx.font = `${nombres[i] === "Yahoo" ? 800 : 600} 12px "Inter", sans-serif`;
        ctx.textBaseline = "middle";
        ctx.fillText(`${valores[i].toString().replace(".", ",")} %`, barra.x + 8, barra.y);
        ctx.restore();
      });
    },
  };

  GRAFICOS[canvasId] = new Chart(canvas, {
    type: "bar",
    data: {
      labels: nombres,
      datasets: [
        {
          label: "Participación (%)",
          data: valores,
          backgroundColor: nombres.map((n) => (n === "Yahoo" ? COLOR_PRINCIPAL : COLOR_SECUNDARIO)),
          borderRadius: 4,
          borderSkipped: "start",
          barThickness: 16,
          minBarLength: 3, // para que la barra de Yahoo (0,2 %) se vea
        },
      ],
    },
    plugins: [etiquetaValor],
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { right: 48 } },
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (item) => ` ${item.raw} % del mercado` } },
      },
      scales: {
        x: {
          beginAtZero: true,
          max: 25,
          grid: { color: COLOR_GRID },
          border: { display: false },
          ticks: { callback: (v) => `${v} %` },
        },
        y: {
          grid: { display: false },
          border: { display: false },
          ticks: {
            font: (ctx) => ({ weight: nombres[ctx.index] === "Yahoo" ? 800 : 600 }),
            color: (ctx) => (nombres[ctx.index] === "Yahoo" ? "#5f01d1" : COLOR_TEXTO),
          },
        },
      },
    },
  });
}