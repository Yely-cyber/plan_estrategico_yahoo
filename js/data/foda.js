/* =========================================================
   DATOS · 5.3 Matriz FODA cruzada (Cuadro 5.1)
   "factores" enlaza cada estrategia con los códigos de la
   auditoría (los nombres se toman de js/data/auditoria.js).
   ========================================================= */
const FODA_CRUZADA = {
  fo: {
    titulo: "Estrategias FO",
    subtitulo: "Fortalezas + Oportunidades",
    estrategias: [
      { codigo: "FO1", factores: ["F3", "O1"], texto: "Aprovechar la plataforma publicitaria propia para ampliar la publicidad automatizada y segmentada, incrementando la monetización digital." },
      { codigo: "FO2", factores: ["F1", "O2"], texto: "Utilizar el liderazgo de Yahoo Finance para ampliar servicios financieros a inversores minoristas con análisis y suscripciones prémium." },
      { codigo: "FO3", factores: ["F2", "O3"], texto: "Aprovechar el reconocimiento internacional de Yahoo para establecer alianzas de distribución de contenidos y ampliar su alcance." },
    ],
  },
  fa: {
    titulo: "Estrategias FA",
    subtitulo: "Fortalezas + Amenazas",
    estrategias: [
      { codigo: "FA1", factores: ["F1", "A1"], texto: "Aprovechar Yahoo Finance, Yahoo Sports y Yahoo News para diferenciarse frente a grandes competidores tecnológicos." },
      { codigo: "FA2", factores: ["F4", "A3"], texto: "Fortalecer la protección y el monitoreo de la infraestructura digital frente a ataques informáticos y filtraciones de datos." },
      { codigo: "FA3", factores: ["F6", "A4"], texto: "Utilizar datos propios de primera mano, respetando la privacidad, para reducir la dependencia de terceros ante las regulaciones publicitarias." },
    ],
  },
  do: {
    titulo: "Estrategias DO",
    subtitulo: "Debilidades + Oportunidades",
    estrategias: [
      { codigo: "DO1", factores: ["D2", "O3"], texto: "Establecer acuerdos con plataformas digitales y operadores para mejorar la gestión de alianzas y ampliar la distribución de contenidos." },
      { codigo: "DO2", factores: ["D4", "O4"], texto: "Priorizar proyectos de inteligencia artificial en los servicios principales para optimizar la inversión tecnológica." },
      { codigo: "DO3", factores: ["D6", "O5"], texto: "Modernizar las aplicaciones móviles con funciones personalizadas para atraer y fidelizar a usuarios jóvenes." },
    ],
  },
  da: {
    titulo: "Estrategias DA",
    subtitulo: "Debilidades + Amenazas",
    estrategias: [
      { codigo: "DA1", factores: ["D1", "A1"], texto: "Concentrar recursos en las principales plataformas digitales para reducir la sobrediversificación y afrontar la competencia." },
      { codigo: "DA2", factores: ["D3", "A1"], texto: "Optimizar Yahoo Search e integrarlo con otros servicios de Yahoo para reducir la desventaja competitiva." },
      { codigo: "DA3", factores: ["D5", "A5"], texto: "Fortalecer las plataformas web y las aplicaciones multiplataforma para reducir la dependencia de ecosistemas móviles de terceros." },
    ],
  },
};