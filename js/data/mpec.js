/* =========================================================
   DATOS · 6.1 Matriz de la Planeación Estratégica Cuantitativa (MPEC)
   Los factores y sus valores (pesos) se toman de las matrices
   EFE y EFI (js/data/matrices.js). Aquí solo van los PA.
   PA = [Penetración en el mercado, Desarrollo de mercados, Desarrollo de productos]
   PTA = Valor × PA (lo calcula la página)
   ========================================================= */
const MPEC = {
  estrategias: ["Penetración en el mercado", "Desarrollo de mercados", "Desarrollo de productos"],
  elegida: 2, // índice de la estrategia más atractiva (Desarrollo de productos)

  pa: {
    O1: [4, 2, 3], O2: [3, 4, 4], O3: [2, 4, 2], O4: [2, 1, 4], O5: [3, 3, 4], O6: [3, 2, 4],
    A1: [3, 2, 4], A2: [4, 2, 4], A3: [2, 2, 4], A4: [4, 2, 3], A5: [2, 2, 4], A6: [2, 2, 4],
    F1: [4, 3, 4], F2: [4, 4, 3], F3: [4, 3, 3], F4: [3, 3, 4], F5: [3, 2, 3], F6: [4, 2, 4],
    D1: [4, 2, 3], D2: [2, 4, 2], D3: [3, 1, 4], D4: [4, 2, 2], D5: [2, 2, 4], D6: [3, 4, 4],
  },

  escala: "PA: 1 = sin atractivo · 2 = algo atractivo · 3 = más o menos atractivo · 4 = muy atractivo. PTA = Valor × PA.",

  interpretacion: [
    "La estrategia de Desarrollo de Productos, con un puntaje de 7.05, es la alternativa más atractiva para Yahoo durante 2027–2030, por encima de la Penetración en el Mercado (6.41) y el Desarrollo de Mercados (5.05). Refleja su mayor capacidad para aprovechar las fortalezas y oportunidades, y para reducir las debilidades y afrontar las amenazas: orienta los recursos hacia la modernización de los servicios digitales, la inteligencia artificial, las aplicaciones móviles y la ciberseguridad.",
    "De manera complementaria, la Penetración en el Mercado contribuiría a fidelizar a la base actual de usuarios y fortalecer la participación en los mercados donde opera. Aplicar ambas estrategias en conjunto permitiría consolidar las ventajas competitivas y promover un crecimiento sostenible.",
  ],
};