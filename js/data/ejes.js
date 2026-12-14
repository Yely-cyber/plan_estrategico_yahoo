/* =========================================================
   DATOS · 6.2 Ejes estratégicos y planes operativos
   (Cuadros 6.2 a 6.5)
   ========================================================= */
const EJES = [
  {
    id: "ia",
    corto: "Inteligencia Artificial",
    titulo: "Innovar la oferta digital de Yahoo mediante Inteligencia Artificial",
    icono: "chip",
    resumen: "Integrar IA en Finance, News, Sports y Mail, y priorizar la inversión tecnológica en proyectos de alto impacto.",
    base: "Desarrollo de productos · MPEC 7.05",
    objetivos: [
      {
        objetivo: "Integrar IA en Yahoo Finance",
        acciones: "Incorporar herramientas de análisis predictivo y tableros personalizados para inversores minoristas. Lanzar funciones prémium basadas en IA.",
        responsable: "Director de Operaciones (COO)",
        indicador: "Aumento del 25 % en el tiempo de permanencia de los usuarios en Yahoo Finance hacia el 2028.",
      },
      {
        objetivo: "Personalizar los contenidos de News y Sports",
        acciones: "Implementar sistemas de recomendación con IA según los intereses de cada usuario.",
        responsable: "Director de Tecnología (CTO)",
        indicador: "Incremento del 20 % en la tasa de clics sobre contenido recomendado al 2028.",
      },
      {
        objetivo: "Incorporar IA en Yahoo Mail",
        acciones: "Desarrollar funciones de resumen, clasificación automática y redacción asistida de correos.",
        responsable: "Director de Tecnología (CTO)",
        indicador: "40 % de los usuarios activos de Yahoo Mail usando al menos una función de IA al 2029.",
      },
      {
        objetivo: "Priorizar la inversión tecnológica en IA",
        acciones: "Concentrar el presupuesto de investigación y desarrollo en proyectos de IA de los servicios principales. Migrar los servicios críticos a una nube escalable.",
        responsable: "Directora Financiera (CFO)",
        indicador: "Al menos 30 % del presupuesto de TI destinado a IA al 2028 y reducción del 20 % en costos de infraestructura al 2030.",
      },
    ],
    interpretacion:
      "Se eligió este eje porque la MPEC determinó que el Desarrollo de Productos es la estrategia más atractiva para Yahoo (7.05), y la Matriz de la Estrategia Principal recomienda aprovechar la inteligencia artificial para recuperar competitividad. Además, el análisis competitivo muestra que la incorporación de IA es una de las mayores desventajas de la empresa frente a Google y Microsoft. Las acciones priorizan proyectos de alto impacto para compensar la menor capacidad de inversión y capitalizan el liderazgo de Yahoo Finance. Con este eje, Yahoo puede modernizar sus servicios principales y avanzar desde el cuadrante de Interrogantes hacia el de Estrellas en la matriz BCG.",
  },
  {
    id: "movil",
    corto: "Experiencia Móvil",
    titulo: "Modernizar la experiencia móvil y captar a las nuevas generaciones",
    icono: "movil",
    resumen: "Rediseñar las apps con enfoque mobile-first, atraer al público joven y reducir la dependencia de tiendas de terceros.",
    base: "Desarrollo de productos · MPEC 7.05",
    objetivos: [
      {
        objetivo: "Rediseñar las aplicaciones móviles",
        acciones: "Rediseñar las apps de Yahoo Mail, Finance y Sports con enfoque mobile-first, una interfaz moderna y menores tiempos de carga.",
        responsable: "Director de Tecnología (CTO)",
        indicador: "Incremento del 30 % de usuarios activos mensuales en apps móviles al 2029.",
      },
      {
        objetivo: "Atraer al público joven",
        acciones: "Desarrollar formatos de contenido breve y visual (videos cortos, resúmenes interactivos) en News y Sports. Implementar notificaciones y portadas personalizadas.",
        responsable: "Director de Operaciones (COO)",
        indicador: "Aumento del 25 % de usuarios entre 18 y 34 años al 2029.",
      },
      {
        objetivo: "Fortalecer las plataformas web y multiplataforma",
        acciones: "Desarrollar versiones web progresivas (PWA) y apps multiplataforma para reducir la dependencia de las tiendas de aplicaciones.",
        responsable: "Director de Tecnología (CTO)",
        indicador: "20 % del tráfico móvil proveniente de canales propios (PWA y web) al 2029.",
      },
      {
        objetivo: "Ampliar la distribución mediante alianzas",
        acciones: "Establecer acuerdos con fabricantes de Smart TV, dispositivos móviles y operadores de telecomunicaciones para distribuir contenidos y preinstalar las apps.",
        responsable: "Director Ejecutivo (CEO)",
        indicador: "Al menos 3 nuevas alianzas y aumento del 15 % del tráfico desde canales aliados al 2029.",
      },
    ],
    interpretacion:
      "Este eje responde a dos debilidades críticas: la menor capacidad de Yahoo para atraer usuarios jóvenes y su dependencia de ecosistemas móviles de terceros, agravadas por la migración de audiencias hacia las redes sociales. El análisis competitivo confirma que la presencia móvil y la fidelización son desventajas frente a los líderes, y la Matriz Interna-Externa recomienda mejorar el rendimiento de las aplicaciones para captar al público joven. Las acciones buscan modernizar las apps, fortalecer las plataformas web multiplataforma y mejorar la gestión de alianzas, para renovar la base de usuarios y reducir el riesgo de depender de plataformas ajenas.",
  },
  {
    id: "ciber",
    corto: "Ciberseguridad",
    titulo: "Fortalecer la ciberseguridad y la protección de datos",
    icono: "escudo",
    resumen: "Proteger las cuentas, combatir el phishing, monitorear la infraestructura 24/7 y garantizar el cumplimiento de privacidad.",
    base: "Desarrollo de productos · MPEC 7.05",
    objetivos: [
      {
        objetivo: "Reforzar la seguridad de las cuentas",
        acciones: "Implementar autenticación multifactor y acceso sin contraseña (passkeys) en Yahoo Mail.",
        responsable: "Director de Seguridad de la Información (CISO)",
        indicador: "Reducción del 40 % de cuentas comprometidas al 2028.",
      },
      {
        objetivo: "Combatir el phishing y el fraude digital",
        acciones: "Desplegar sistemas de detección de phishing basados en IA. Lanzar campañas de concientización para usuarios.",
        responsable: "Director de Seguridad de la Información (CISO)",
        indicador: "Reducción del 35 % de correos fraudulentos que llegan a la bandeja de entrada al 2028.",
      },
      {
        objetivo: "Fortalecer el monitoreo y la respuesta ante incidentes",
        acciones: "Crear un Centro de Operaciones de Seguridad (SOC) 24/7 sobre la infraestructura de red existente. Capacitar al personal en gestión de incidentes.",
        responsable: "Director de Tecnología (CTO)",
        indicador: "Reducción del 50 % en el tiempo de detección y respuesta ante incidentes al 2027.",
      },
      {
        objetivo: "Garantizar el cumplimiento normativo de privacidad",
        acciones: "Adecuar la gestión de datos a regulaciones como GDPR y CCPA. Realizar auditorías periódicas de privacidad.",
        responsable: "Director Jurídico (CLO)",
        indicador: "Cero sanciones regulatorias por privacidad durante el periodo 2027–2030.",
      },
    ],
    interpretacion:
      "Se seleccionó este eje porque las vulnerabilidades de ciberseguridad y el fraude digital amenazan directamente la confianza en Yahoo Mail, el servicio que genera su principal activo estratégico: los datos de primera mano de sus usuarios. A la vez, la privacidad puede convertirse en un factor de diferenciación frente a competidores con crisis de confianza. Las acciones aprovechan la infraestructura de red de alta capacidad para fortalecer la protección y el monitoreo continuo, respetando regulaciones internacionales cada vez más estrictas. Este eje está alineado con la visión de Yahoo de ser un espacio confiable en Internet: sin seguridad, los demás ejes perderían credibilidad.",
  },
  {
    id: "adtech",
    corto: "Rentabilidad AdTech",
    titulo: "Incrementar la participación y rentabilidad en los mercados actuales",
    icono: "sube",
    resumen: "Optimizar la plataforma AdTech, impulsar las suscripciones prémium, concentrar recursos e integrar Yahoo Search.",
    base: "Penetración en el mercado · MPEC 6.41",
    objetivos: [
      {
        objetivo: "Optimizar la rentabilidad de la plataforma AdTech",
        acciones: "Mejorar la segmentación publicitaria con los datos de primera mano (first-party data) de Yahoo Mail. Ampliar los formatos de publicidad automatizada y nativa.",
        responsable: "Director de Operaciones (COO)",
        indicador: "Aumento del 15 % en los ingresos por publicidad programática al 2029.",
      },
      {
        objetivo: "Impulsar la monetización por suscripciones",
        acciones: "Ampliar los planes prémium de Yahoo Finance y Yahoo Mail con funciones de valor agregado. Aplicar estrategias de conversión de usuarios gratuitos a suscriptores.",
        responsable: "Directora Financiera (CFO)",
        indicador: "Incremento del 25 % en el número de suscriptores prémium al 2029.",
      },
      {
        objetivo: "Concentrar recursos en los servicios más rentables",
        acciones: "Evaluar el portafolio de servicios e integrar o discontinuar los de baja rentabilidad. Reasignar recursos a las plataformas principales.",
        responsable: "Director Ejecutivo (CEO)",
        indicador: "100 % del portafolio evaluado al 2027 y reducción del 15 % en costos operativos de servicios secundarios al 2029.",
      },
      {
        objetivo: "Integrar Yahoo Search con el ecosistema de Yahoo",
        acciones: "Integrar el buscador con Mail, Finance, News y Sports. Mejorar la relevancia de los resultados de búsqueda.",
        responsable: "Director de Tecnología (CTO)",
        indicador: "Incremento del 10 % en búsquedas realizadas desde los servicios integrados al 2029.",
      },
    ],
    interpretacion:
      "Este eje complementa a los anteriores y responde a la Matriz Interna-Externa, que ubica a Yahoo en Conservar y Mantener y recomienda la Penetración en el Mercado, la segunda estrategia más atractiva en la MPEC (6.41). Las acciones aprovechan mejor los activos actuales: amplían la publicidad automatizada con la plataforma propia e impulsan las suscripciones prémium en Yahoo Finance. Además, concentran recursos en los servicios más rentables para corregir la sobrediversificación e integran Yahoo Search con los demás portales para reducir su desventaja frente a Google. Así, Yahoo incrementa sus ingresos sin grandes inversiones en mercados nuevos.",
  },
];