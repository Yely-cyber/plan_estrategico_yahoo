/* =========================================================
   DATOS · Capítulo 4: Aportación de la información
   Matrices EFE, EFI y MPC (cuadros 4.1, 4.2 y 4.3)
   peso = valor · cal = clasificación (1 a 4)
   El valor ponderado (peso × cal) lo calcula la página.
   ========================================================= */
const MATRICES = {
  efe: {
    id: "efe",
    nombre: "Matriz EFE",
    titulo: "Evaluación de Factores Externos",
    cuadro: "Cuadro 4.1",
    grupos: [
      {
        nombre: "Oportunidades",
        factores: [
          { codigo: "O1", factor: "Crecimiento de la publicidad digital y programática.", peso: 0.12, cal: 4 },
          { codigo: "O2", factor: "Expansión de servicios financieros digitales para inversores minoristas.", peso: 0.12, cal: 4 },
          { codigo: "O3", factor: "Alianzas estratégicas y sindicación de contenidos.", peso: 0.08, cal: 3 },
          { codigo: "O4", factor: "Expansión de productos y servicios basados en IA.", peso: 0.03, cal: 3 },
          { codigo: "O5", factor: "Fidelización de las nuevas generaciones mediante aplicaciones móviles optimizadas.", peso: 0.07, cal: 3 },
          { codigo: "O6", factor: "Diferenciación competitiva en ciberseguridad y privacidad de datos.", peso: 0.08, cal: 3 },
        ],
      },
      {
        nombre: "Amenazas",
        factores: [
          { codigo: "A1", factor: "Intensa competencia de corporaciones tecnológicas.", peso: 0.15, cal: 1 },
          { codigo: "A2", factor: "Migración de audiencias hacia redes sociales y plataformas alternativas.", peso: 0.11, cal: 1 },
          { codigo: "A3", factor: "Vulnerabilidades de ciberseguridad y filtraciones de datos.", peso: 0.09, cal: 2 },
          { codigo: "A4", factor: "Volatilidad y regulaciones en el mercado de publicidad digital.", peso: 0.05, cal: 2 },
          { codigo: "A5", factor: "Dependencia tecnológica y exclusión de ecosistemas móviles de terceros.", peso: 0.05, cal: 2 },
          { codigo: "A6", factor: "Proliferación de técnicas de suplantación de identidad (phishing) y fraude digital.", peso: 0.05, cal: 2 },
        ],
      },
    ],
    // Si se deja en null, se muestra la suma calculada.
    totalReportado: 2.48,
    lectura: "Ligeramente por debajo del promedio (2.50)",
    interpretacion:
      "El valor ponderado de 2.48 indica que Yahoo presenta una respuesta ligeramente inferior al promedio frente a los factores externos de su entorno. Si bien aprovecha oportunidades como el crecimiento de la publicidad digital, la expansión de los servicios financieros digitales y el desarrollo de productos basados en inteligencia artificial, todavía presenta dificultades para responder eficazmente a amenazas como la intensa competencia de grandes corporaciones tecnológicas y la migración de usuarios hacia redes sociales y otras plataformas digitales.",
  },

  efi: {
    id: "efi",
    nombre: "Matriz EFI",
    titulo: "Evaluación de Factores Internos",
    cuadro: "Cuadro 4.2",
    grupos: [
      {
        nombre: "Fortalezas",
        factores: [
          { codigo: "F1", factor: "Liderazgo en portales de contenido especializado (Yahoo Finance, Yahoo Sports, Yahoo News).", peso: 0.12, cal: 4 },
          { codigo: "F2", factor: "Mayor posicionamiento y notoriedad de marca internacional (brand awareness).", peso: 0.08, cal: 3 },
          { codigo: "F3", factor: "Ecosistema tecnológico de publicidad programática propio (AdTech).", peso: 0.10, cal: 4 },
          { codigo: "F4", factor: "Infraestructura de red de alta capacidad y disponibilidad.", peso: 0.05, cal: 3 },
          { codigo: "F5", factor: "Estructura de capital privado con respaldo estratégico de Apollo Global Management.", peso: 0.08, cal: 3 },
          { codigo: "F6", factor: "Sólida base de datos propia respaldada por Yahoo Mail (first-party data).", peso: 0.11, cal: 4 },
        ],
      },
      {
        nombre: "Debilidades",
        factores: [
          { codigo: "D1", factor: "Sobrediversificación de servicios que dispersa recursos y esfuerzos estratégicos.", peso: 0.06, cal: 2 },
          { codigo: "D2", factor: "Mala gestión histórica de alianzas e inversiones estratégicas.", peso: 0.06, cal: 2 },
          { codigo: "D3", factor: "Menor posicionamiento y presencia de Yahoo Search frente a buscadores líderes como Google.", peso: 0.10, cal: 1 },
          { codigo: "D4", factor: "Menor capacidad de inversión tecnológica frente a grandes competidores del sector.", peso: 0.09, cal: 1 },
          { codigo: "D5", factor: "Limitada presencia en ecosistemas móviles propios y dependencia de plataformas de terceros.", peso: 0.07, cal: 2 },
          { codigo: "D6", factor: "Menor capacidad para captar y mantener usuarios de nuevas generaciones frente a redes sociales.", peso: 0.08, cal: 1 },
        ],
      },
    ],
    // OJO: la suma de los valores ponderados de esta tabla da 2.60,
    // pero el informe reporta 2.40. Revisar y corregir (ver chat).
    totalReportado: 2.40,
    lectura: "Ligeramente por debajo del promedio (2.50)",
    interpretacion:
      "Yahoo se encuentra ligeramente por debajo del promedio de la industria (2.50). Aunque posee activos de gran valor que generan tráfico monetizable, como Yahoo Finance, Yahoo Mail y su infraestructura de AdTech, sus debilidades estructurales —principalmente la falta de un sistema operativo móvil propio, la baja cuota en búsquedas frente a Google y la reducida inversión tecnológica respecto a las grandes tecnológicas— frenan su capacidad de competir al máximo nivel.",
  },

  mpc: {
    id: "mpc",
    nombre: "Matriz MPC",
    titulo: "Perfil Competitivo",
    cuadro: "Cuadro 4.3",
    empresas: ["Yahoo", "Google", "Microsoft"],
    // cal = [Yahoo, Google, Microsoft]
    factores: [
      { factor: "Reconocimiento de marca y alcance global.", peso: 0.12, cal: [3, 4, 4] },
      { factor: "Posicionamiento en servicios de búsqueda.", peso: 0.14, cal: [2, 4, 3] },
      { factor: "Capacidad de publicidad digital y monetización.", peso: 0.13, cal: [3, 4, 3] },
      { factor: "Innovación e incorporación de inteligencia artificial.", peso: 0.13, cal: [2, 4, 4] },
      { factor: "Calidad y posicionamiento de servicios de correo electrónico.", peso: 0.11, cal: [3, 4, 4] },
      { factor: "Diversificación de contenidos y servicios digitales.", peso: 0.11, cal: [4, 3, 3] },
      { factor: "Presencia e integración en ecosistemas móviles.", peso: 0.09, cal: [2, 4, 3] },
      { factor: "Ciberseguridad y protección de datos.", peso: 0.07, cal: [3, 3, 4] },
      { factor: "Alianzas e integración estratégica de servicios.", peso: 0.05, cal: [3, 4, 4] },
      { factor: "Fidelización y retención de usuarios.", peso: 0.05, cal: [2, 4, 3] },
    ],
    nota: "C = Clasificación; P = Puntaje ponderado. Escala: 1 = debilidad principal, 2 = debilidad menor, 3 = fortaleza menor, 4 = fortaleza principal.",
    interpretacion: [
      "Google alcanza el mayor puntaje ponderado (3.82) y se ubica como el competidor más sólido, con fortalezas en búsqueda, publicidad digital, inteligencia artificial, ecosistema tecnológico y fidelización de usuarios.",
      "Microsoft obtiene 3.48 y destaca por su innovación tecnológica, incorporación de IA, servicios de correo, ciberseguridad e integración de servicios en su ecosistema.",
      "Yahoo alcanza 2.70: una posición competitiva menor, aunque mantiene fortalezas en el reconocimiento de su marca y, sobre todo, en la diversificación de sus servicios (Mail, Finance, News y Sports). Para 2027–2030 deberá fortalecer su motor de búsqueda, la incorporación de IA, su presencia móvil y la fidelización de usuarios.",
    ],
  },
};

/* =========================================================
   DATOS · Capítulo 5: Etapa de Ajuste
   PEYEA (Cuadro 5.2), BCG, IE (Cuadro 5.3) y Estrategia Principal
   ========================================================= */
const AJUSTE = {
  peyea: {
    // Los promedios y la posición (X, Y) los calcula la página.
    dimensiones: {
      ff: {
        nombre: "Fortaleza financiera (FF)",
        variables: [
          ["Rendimiento sobre la inversión", 4],
          ["Capital de trabajo", 3],
          ["Facilidad para salir del mercado", 4],
          ["Riesgo involucrado en el negocio", 2],
          ["Liquidez y flujo de caja", 5],
          ["Respaldo de capital privado", 3],
        ],
      },
      fi: {
        nombre: "Fortaleza industrial (FI)",
        variables: [
          ["Potencial de crecimiento", 4],
          ["Potencial de utilidades", 5],
          ["Estabilidad financiera", 3],
          ["Conocimiento tecnológico", 5],
          ["Utilización de recursos", 4],
          ["Facilidad de ingreso al mercado", 3],
        ],
      },
      ea: {
        nombre: "Estabilidad ambiental (EA)",
        variables: [
          ["Cambios tecnológicos", -4],
          ["Tasa de inflación", -3],
          ["Variación de la demanda", -5],
          ["Rango de precios de los productos de la competencia", -4],
          ["Barreras de ingreso al mercado", -2],
          ["Presión competitiva", -5],
        ],
      },
      vc: {
        nombre: "Ventaja competitiva (VC)",
        variables: [
          ["Participación en el mercado", -2],
          ["Calidad del producto", -2],
          ["Lealtad de los clientes", -3],
          ["Conocimiento tecnológico", -4],
          ["Control sobre proveedores y distribuidores", -2],
          ["Notoriedad y valor de marca internacional", -3],
        ],
      },
    },
    interpretacion:
      "Yahoo presenta un perfil estratégico competitivo, caracterizado por oportunidades para desenvolverse en el sector tecnológico. Sin embargo, sus ventajas competitivas son limitadas y su posición se ve afectada por la presión de los competidores, los cambios tecnológicos y la inestabilidad del entorno externo. Por ello, la empresa debe aprovechar sus fortalezas financieras e industriales para mejorar su posicionamiento y fortalecer su capacidad de competencia.",
  },

  bcg: {
    participacion: [
      ["Google", 23.7],
      ["Meta", 15.8],
      ["Amazon", 5.5],
      ["ByteDance", 4.3],
      ["Alibaba", 2.8],
      ["Microsoft", 1.6],
      ["Yahoo", 0.2],
    ],
    crecimiento: 10.13, // % de crecimiento de la industria
    cuadrante: "I. Interrogantes",
    interpretacion: [
      "Yahoo se encuentra en el cuadrante I – Interrogantes, caracterizado por una baja participación relativa en un mercado con crecimiento positivo. Enfrenta una fuerte competencia, pero también dispone de oportunidades para fortalecer su presencia en el sector digital.",
      "Se recomienda aplicar estrategias intensivas —penetración de mercado, desarrollo de mercados y desarrollo de productos— para incrementar su participación y avanzar hacia el cuadrante de Estrellas.",
    ],
  },

  ie: {
    cuadrante: "V",
    region: "Conservar y mantener",
    interpretacion:
      "Posicionarse en el cuadrante V refleja que Yahoo posee un rendimiento interno equilibrado y una capacidad de respuesta moderada ante el mercado digital. Aunque dispone de activos competitivos (AdTech, portales temáticos de alta demanda y la base de datos de Yahoo Mail), sus limitaciones estructurales y el dominio de Google y Microsoft le impiden situarse todavía en el área de Crecer y Construir.",
    estrategias: [
      {
        nombre: "Penetración en el mercado",
        acciones: [
          "Elevar la retención y la recurrencia de visitas en sus verticales principales (Finance, Sports y News).",
          "Optimizar la rentabilidad comercial mediante su AdTech propio, aprovechando los datos de primera mano de Yahoo Mail.",
        ],
      },
      {
        nombre: "Desarrollo de productos",
        acciones: [
          "Integrar inteligencia artificial para experiencias personalizadas y análisis predictivo, con énfasis en Yahoo Finance.",
          "Mejorar las aplicaciones móviles y la ciberseguridad para captar al público joven y frenar la migración a redes sociales.",
        ],
      },
    ],
  },

  principal: {
    cuadrante: "II",
    crecimientoMercado: "8.8 % (mercado publicitario mundial, 2025 · WPP Media)",
    cuadrantes: {
      II: { titulo: "Cuadrante II", estrategias: ["Desarrollo de mercados", "Penetración en el mercado", "Desarrollo de productos", "Integración horizontal", "Enajenación", "Liquidación"] },
      I: { titulo: "Cuadrante I", estrategias: ["Desarrollo de mercados", "Penetración en el mercado", "Desarrollo de productos", "Integración hacia delante", "Integración hacia atrás", "Integración horizontal", "Diversificación concéntrica"] },
      III: { titulo: "Cuadrante III", estrategias: ["Recorte de gastos", "Diversificación concéntrica", "Diversificación horizontal", "Diversificación de conglomerados", "Enajenación", "Liquidación"] },
      IV: { titulo: "Cuadrante IV", estrategias: ["Diversificación concéntrica", "Diversificación horizontal", "Diversificación de conglomerados", "Alianzas estratégicas"] },
    },
    interpretacion: [
      "Yahoo participa en un mercado de rápido crecimiento, pero presenta una posición competitiva débil frente a Google, Meta y Amazon, que concentran gran parte del mercado publicitario y cuentan con mayores recursos.",
      "La empresa necesita replantear sus estrategias actuales, identificar los factores que limitan su competitividad y fortalecer sus servicios digitales, desarrollar nuevos productos e incrementar su participación, aprovechando especialmente la inteligencia artificial.",
    ],
  },
};