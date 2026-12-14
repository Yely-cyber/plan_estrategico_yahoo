/* =========================================================
   DATOS · Capítulo 3: Auditoría Externa e Interna
   Los códigos (O1, A1, F1, D1) coinciden con la matriz FODA.
   ========================================================= */
const AUDITORIA = {
  externo: {
    oportunidades: [
      {
        codigo: "O1",
        titulo: "Crecimiento de la publicidad digital y programática",
        texto: "La demanda corporativa de formatos publicitarios automatizados y segmentados permite a Yahoo incrementar sus ingresos optimizando sus herramientas programáticas y de publicidad nativa, integrando anuncios de alto impacto de forma orgánica en sus portales.",
      },
      {
        codigo: "O2",
        titulo: "Expansión de servicios financieros digitales para inversores minoristas",
        texto: "El aumento de inversores particulares que demandan datos en tiempo real es un mercado clave para Yahoo Finance, que puede diversificar ingresos con suscripciones prémium, análisis predictivo y tableros personalizados.",
      },
      {
        codigo: "O3",
        titulo: "Alianzas estratégicas y sindicación de contenidos",
        texto: "La distribución controlada de sus verticales líderes (noticias, deportes y finanzas) mediante acuerdos con aplicaciones de terceros, fabricantes de Smart TV y operadores de telecomunicaciones permite captar nuevas audiencias.",
      },
      {
        codigo: "O4",
        titulo: "Expansión de productos y servicios basados en IA",
        texto: "Incorporar inteligencia artificial en Yahoo Mail, Finance, Sports y otras plataformas para mejorar la personalización, automatizar funciones y ofrecer nuevas experiencias digitales.",
      },
      {
        codigo: "O5",
        titulo: "Fidelización de las nuevas generaciones mediante apps móviles optimizadas",
        texto: "Rediseñar las plataformas hacia aplicaciones móviles impulsadas por IA, con portadas, contenidos y notificaciones personalizadas, permite captar al segmento joven y elevar el tiempo de permanencia.",
      },
      {
        codigo: "O6",
        titulo: "Diferenciación competitiva en ciberseguridad y privacidad de datos",
        texto: "Ante las crisis de confianza de los competidores, el cifrado de extremo a extremo en Yahoo Mail y la navegación sin rastreo comercial pueden atraer a usuarios e instituciones que priorizan la protección de datos.",
      },
    ],
    amenazas: [
      {
        codigo: "A1",
        titulo: "Intensa competencia de corporaciones tecnológicas consolidadas",
        texto: "Google, Microsoft y Meta dominan el mercado con mayores economías de escala y presupuestos en IA, lo que restringe la expansión de Yahoo en búsquedas y monetización digital.",
      },
      {
        codigo: "A2",
        titulo: "Migración de audiencias hacia redes sociales y plataformas alternativas",
        texto: "Las redes sociales y el streaming se consolidan como canales principales de noticias y entretenimiento, reduciendo el tráfico orgánico hacia los portales tradicionales de Yahoo.",
      },
      {
        codigo: "A3",
        titulo: "Vulnerabilidades de ciberseguridad y filtraciones de datos",
        texto: "Un ataque avanzado o una brecha de información comprometería la confianza en servicios clave como Yahoo Mail y anularía los esfuerzos de diferenciación en privacidad.",
      },
      {
        codigo: "A4",
        titulo: "Volatilidad y regulaciones en el mercado de publicidad digital",
        texto: "Las fluctuaciones de la inversión publicitaria y normativas de privacidad más estrictas (como restricciones a datos de terceros) pueden contraer márgenes e ingresos programáticos.",
      },
      {
        codigo: "A5",
        titulo: "Dependencia tecnológica y exclusión de ecosistemas móviles de terceros",
        texto: "Sin un sistema operativo móvil propio, Yahoo depende de las tiendas y políticas de Android e iOS; cambios en sus reglas pueden limitar drásticamente el acceso a sus usuarios.",
      },
      {
        codigo: "A6",
        titulo: "Proliferación de phishing y fraude digital",
        texto: "El uso indebido del nombre de Yahoo en campañas masivas de fraude erosiona la credibilidad de los usuarios en la autenticidad de las comunicaciones legítimas de la empresa.",
      },
    ],
  },

  interno: {
    fortalezas: [
      {
        codigo: "F1",
        titulo: "Liderazgo en portales de contenido especializado",
        texto: "Yahoo Finance, Yahoo Sports y Yahoo News atraen un tráfico diario de usuarios altamente fidelizados.",
      },
      {
        codigo: "F2",
        titulo: "Posicionamiento y notoriedad de marca internacional",
        texto: "Reconocimiento global de marca (brand awareness) consolidado tras décadas de trayectoria en el mercado digital.",
      },
      {
        codigo: "F3",
        titulo: "Ecosistema propio de publicidad programática",
        texto: "Plataforma publicitaria integral (AdTech) que optimiza la monetización de espacios en canales propios y de terceros.",
      },
      {
        codigo: "F4",
        titulo: "Infraestructura de red de alta capacidad y disponibilidad",
        texto: "Soporte tecnológico y de servidores capaz de gestionar grandes picos de tráfico simultáneo de forma estable y continua.",
      },
      {
        codigo: "F5",
        titulo: "Capital privado con respaldo estratégico",
        texto: "El apoyo financiero de Apollo Global Management le da liquidez y autonomía para reestructurarse sin la volatilidad bursátil.",
      },
      {
        codigo: "F6",
        titulo: "Sólida base de datos propia respaldada por Yahoo Mail",
        texto: "Cientos de millones de usuarios activos de correo facilitan la recolección estratégica de datos de primera mano (first-party data).",
      },
    ],
    debilidades: [
      {
        codigo: "D1",
        titulo: "Sobrediversificación de servicios",
        texto: "La amplia variedad de servicios puede dispersar recursos y esfuerzos estratégicos.",
      },
      {
        codigo: "D2",
        titulo: "Mala gestión de alianzas e inversiones",
        texto: "Dificultad para aprovechar eficientemente las alianzas estratégicas y las inversiones tecnológicas.",
      },
      {
        codigo: "D3",
        titulo: "Menor posicionamiento de Yahoo Search",
        texto: "Menor presencia y reconocimiento frente a buscadores líderes como Google.",
      },
      {
        codigo: "D4",
        titulo: "Menor capacidad de inversión tecnológica",
        texto: "Menos recursos para investigación, desarrollo e infraestructura que los grandes competidores.",
      },
      {
        codigo: "D5",
        titulo: "Limitada presencia en ecosistemas móviles propios",
        texto: "Dependencia de plataformas móviles de terceros para distribuir sus aplicaciones y servicios.",
      },
      {
        codigo: "D6",
        titulo: "Menor capacidad para atraer usuarios jóvenes",
        texto: "Dificultad para captar y retener a las nuevas generaciones frente a redes sociales y plataformas emergentes.",
      },
    ],
  },
};