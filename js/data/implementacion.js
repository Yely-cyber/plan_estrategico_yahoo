/* =========================================================
   DATOS · 6.3 y 6.4 Implementación de la acción estratégica
   (versión resumida del informe)
   ========================================================= */
const IMPLEMENTACION = {
  /* ---------- 6.3.1 Objetivos anuales 2027, agrupados por eje ---------- */
  objetivos2027: [
    {
      eje: "Inteligencia Artificial",
      icono: "chip",
      metas: [
        { valor: "20 %", texto: "del presupuesto de TI destinado a proyectos de IA" },
        { valor: "+10 %", texto: "de permanencia en Yahoo Finance con análisis predictivo" },
        { valor: "+8 %", texto: "de clics en contenido recomendado de News y Sports" },
      ],
    },
    {
      eje: "Experiencia Móvil",
      icono: "movil",
      metas: [
        { valor: "+10 %", texto: "de usuarios activos con las nuevas apps mobile-first" },
        { valor: "+8 %", texto: "de usuarios de 18 a 34 años con contenido breve y visual" },
        { valor: "2", texto: "alianzas con fabricantes u operadores de telecomunicaciones" },
      ],
    },
    {
      eje: "Ciberseguridad",
      icono: "escudo",
      metas: [
        { valor: "−20 %", texto: "de cuentas comprometidas con MFA y passkeys en Mail" },
        { valor: "−15 %", texto: "de correos fraudulentos con detección de phishing por IA" },
        { valor: "−50 %", texto: "en tiempo de respuesta con el SOC 24/7" },
        { valor: "0", texto: "sanciones regulatorias (GDPR y CCPA)" },
      ],
    },
    {
      eje: "Rentabilidad AdTech",
      icono: "sube",
      metas: [
        { valor: "100 %", texto: "del portafolio de servicios evaluado" },
        { valor: "+5 %", texto: "de ingresos por publicidad programática" },
        { valor: "+8 %", texto: "de suscriptores prémium en Yahoo Finance" },
        { valor: "+3 %", texto: "de búsquedas internas con Search integrado en 2 portales" },
      ],
    },
  ],

  /* ---------- 6.3.2 a 6.3.5 Políticas ---------- */
  politicas: [
    {
      id: "presupuesto",
      titulo: "Presupuestaria",
      responsable: "Dirección Financiera (CFO), con CTO, COO y CISO",
      items: [
        { titulo: "Planificación anual", texto: "Presupuesto de TI alineado con los cuatro ejes estratégicos." },
        { titulo: "Prioridad a la IA", texto: "20 % del presupuesto de TI en 2027 y al menos 30 % en 2028." },
        { titulo: "Ciberseguridad y privacidad", texto: "Recursos garantizados para el SOC, auditorías y cumplimiento normativo." },
        { titulo: "Optimización de costos", texto: "Reducir 20 % los costos de infraestructura hacia el 2030." },
        { titulo: "Evaluación de inversiones", texto: "Análisis de ROI y TCO; proyectos inciertos primero como piloto." },
        { titulo: "Control y seguimiento", texto: "Seguimiento mensual del gasto y revisión trimestral de la ejecución." },
      ],
    },
    {
      id: "rrhh",
      titulo: "Recursos humanos",
      responsable: "Recursos Humanos, con CTO, COO y CISO",
      items: [
        { titulo: "Talento especializado", texto: "Incorporar perfiles en IA, datos, nube, UX y ciberseguridad." },
        { titulo: "Capacitación continua", texto: "Formación en tecnologías emergentes y metodologías ágiles." },
        { titulo: "Upskilling y reskilling", texto: "Reconversión y movilidad interna ante la automatización." },
        { titulo: "Ciberseguridad obligatoria", texto: "100 % del personal técnico capacitado durante 2027." },
        { titulo: "Equipos multidisciplinarios", texto: "Especialistas de distintas áreas trabajando de forma coordinada." },
        { titulo: "Retención y bienestar", texto: "Reconocimiento, inclusión, flexibilidad y transferencia del conocimiento." },
      ],
    },
    {
      id: "cambio",
      titulo: "Gestión del cambio",
      responsable: "Alta dirección (CEO, CTO, COO, CFO, CISO y CLO)",
      items: [
        { titulo: "Liderazgo ejecutivo", texto: "La alta dirección impulsa y comunica la transformación." },
        { titulo: "Comunicación continua", texto: "Canales internos para informar avances y reducir la incertidumbre." },
        { titulo: "Formación técnica", texto: "Programas intensivos en IA, mobile-first, PWA y respuesta ante incidentes." },
        { titulo: "Metodologías ágiles", texto: "Trabajo colaborativo, hitos trimestrales y evaluación por resultados." },
      ],
    },
    {
      id: "todos",
      titulo: "Política para todos",
      responsable: "Obligatoria para todo el personal de Yahoo",
      items: [
        { titulo: "Seguridad y privacidad por diseño", texto: "MFA, passkeys y respeto a GDPR y CCPA en todo manejo de datos." },
        { titulo: "IA responsable", texto: "Uso ético y eficiente de la IA en procesos y productos." },
        { titulo: "Enfoque mobile-first", texto: "Interfaces intuitivas, rápidas y accesibles para todos los usuarios." },
        { titulo: "Uso eficiente de recursos", texto: "Proyectos alineados con los servicios principales, sin duplicar esfuerzos." },
        { titulo: "Ética y mejora continua", texto: "Reportar incidentes y participar en auditorías y evaluaciones." },
      ],
    },
  ],

  /* ---------- 6.4.2 Riesgos (Cuadro 6.6) ---------- */
  riesgos: [
    { riesgo: "Resistencia al cambio", impacto: "Menor productividad y retrasos en los objetivos.", medida: "Capacitación, comunicación interna y participación del personal." },
    { riesgo: "Sobrecostos tecnológicos", impacto: "Menor rentabilidad y menos recursos para otros proyectos.", medida: "Evaluación financiera y aprobación progresiva de inversiones." },
    { riesgo: "Dependencia de proveedores", impacto: "Pérdida de autonomía tecnológica y de negociación.", medida: "Diversificar proveedores y contratos que permitan migrar." },
    { riesgo: "Errores en sistemas de IA", impacto: "Pérdida de credibilidad y de confianza del usuario.", medida: "Evaluación continua de resultados y supervisión humana." },
    { riesgo: "Pérdida de conocimiento", impacto: "Menores capacidades internas para servicios críticos.", medida: "Retención del talento, documentación y transferencia." },
    { riesgo: "Pérdida de usuarios tradicionales", impacto: "Menos tráfico y menor fidelización a la marca.", medida: "Modernización progresiva según cada segmento de usuarios." },
    { riesgo: "Incidentes de seguridad", impacto: "Interrupciones, pérdidas económicas y daño reputacional.", medida: "Cultura de seguridad y planes de continuidad del negocio." },
    { riesgo: "Reacción de los competidores", impacto: "Reducción de las ventajas logradas con la innovación.", medida: "Diferenciación de servicios y revisión periódica de estrategias." },
  ],

  /* ---------- 6.4.4 Hoja de ruta ---------- */
  hojaDeRuta: [
    { anio: "2027", titulo: "Transformación inicial", texto: "Reorganización de recursos, preparación del personal, evaluación del portafolio y bases tecnológicas." },
    { anio: "2028", titulo: "Consolidación de capacidades", texto: "Servicios con IA más maduros, competencias internas fortalecidas y mayor seguridad y eficiencia." },
    { anio: "2029", titulo: "Crecimiento competitivo", texto: "Mayor aprovechamiento de los mercados actuales, más fidelización e ingresos diversificados." },
    { anio: "2030", titulo: "Sostenibilidad organizacional", texto: "Consolidación de lo logrado, optimización de recursos y evaluación integral para el siguiente periodo." },
  ],
  seguimiento: "Evaluación trimestral de los indicadores operativos y revisión anual de los objetivos estratégicos, con una línea base para medir el avance real.",
};