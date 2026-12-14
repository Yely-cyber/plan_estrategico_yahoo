/* =========================================================
   DATOS · Capítulo 1: Características generales de la Institución
   ========================================================= */
const INSTITUCION = {
  ubicacion: {
    direccion: "770 Broadway, New York, NY 10003, EE. UU.",
    // Mapa interactivo de Google Maps (no necesita clave de API)
    mapaEmbed: "https://maps.google.com/maps?q=770+Broadway,+New+York,+NY+10003&z=15&output=embed",
    // Enlace del botón "Abrir en Maps"
    enlaceMaps: "https://www.google.com/maps/search/?api=1&query=770+Broadway+New+York+NY+10003",
  },

  acerca: [
    "Desde su nacimiento en la década de los 90, Yahoo ha sido pionero en directorios web y motores de búsqueda, y ha desarrollado servicios que se volvieron esenciales para millones de usuarios en todo el mundo.",
    "Hoy es una compañía tecnológica global que funciona como una guía digital para cientos de millones de personas. Su modelo de negocio prioriza a los usuarios para potenciar el rendimiento comercial, conectando con precisión a anunciantes y socios con sus audiencias objetivo.",
  ],

  servicios: [
    {
      nombre: "Yahoo Mail",
      color: "#6001d2",
      img: "assets/img/servicios/mail.png",
      url: "https://mail.yahoo.com",
      descripcion: "Correo electrónico gratuito, con almacenamiento en la nube y medidas de seguridad mejoradas.",
    },
    {
      nombre: "Yahoo Search",
      color: "#7b3ff2",
      img: "assets/img/servicios/search.png",
      url: "https://search.yahoo.com",
      descripcion: "Buscador con resultados relevantes, experiencia personalizada e integración de noticias en su página de inicio.",
    },
    {
      nombre: "Yahoo News",
      color: "#2b6cd9",
      img: "assets/img/servicios/news.png",
      url: "https://news.yahoo.com",
      descripcion: "Fuente confiable de información actualizada que cubre eventos globales con enfoque periodístico riguroso.",
    },
    {
      nombre: "Yahoo Finance",
      color: "#1f9d55",
      img: "assets/img/servicios/finance.png",
      url: "https://finance.yahoo.com",
      descripcion: "Herramientas y análisis detallados para inversores y personas interesadas en el mundo económico.",
    },
    {
      nombre: "Yahoo Sports",
      color: "#e0582b",
      img: "assets/img/servicios/sports.png",
      url: "https://sports.yahoo.com",
      descripcion: "Cobertura de eventos deportivos, análisis y resultados en tiempo real para aficionados de todo el mundo.",
    },
  ],

  organizacion: {
    organigrama: "assets/img/organigrama.png",
    descripcion: "La organización interna de Yahoo se rige bajo una estructura jerárquica y funcional.",
    consejo: {
      cargo: "Consejo de Administración",
      nombre: "Board of Directors",
      funcion: "Gobernanza, decisiones financieras y validación de la estrategia de largo plazo.",
    },
    ceo: {
      cargo: "Director Ejecutivo (CEO)",
      nombre: "Jim Lanzone",
    },
    directivos: [
      { sigla: "COO",  cargo: "Director de Operaciones",               nombre: "Matt Sanchez",     area: "Operaciones y negocios" },
      { sigla: "CFO",  cargo: "Directora Financiera",                  nombre: "Monica Mijaleski", area: "Finanzas" },
      { sigla: "CLO",  cargo: "Director Jurídico",                     nombre: "Darin Bassin",     area: "Leyes" },
      { sigla: "CTO",  cargo: "Director de Tecnología",                nombre: "Lee Zen",          area: "Innovación tecnológica" },
      { sigla: "CISO", cargo: "Director de Seguridad de la Información", nombre: "Sean Zadig",     area: "Seguridad de la información" },
    ],
  },
};