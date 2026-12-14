/* =========================================================
   DATOS · Capítulo 2: Etapa Filosófica
   ========================================================= */
const FILOSOFIA = {
  mision:
    "Ofrecer soluciones digitales innovadoras y servicios de información de calidad que satisfagan las necesidades de los usuarios, facilitando su acceso a contenidos, noticias y herramientas digitales.",

  vision:
    "Ser un espacio confiable y relevante en Internet donde las personas puedan informarse, conectarse y acceder a los contenidos y servicios que les interesan.",

  valores: [
    { nombre: "Excelencia",       icono: "estrella",  descripcion: "Entregar productos de la más alta calidad, buscando la innovación continua y la superación de sus propias metas." },
    { nombre: "Innovación",       icono: "foco",      descripcion: "Fomentar la creatividad y la experimentación, desafiando el orden establecido para diseñar soluciones avanzadas." },
    { nombre: "Trabajo en equipo", icono: "equipo",   descripcion: "Impulsar un entorno colaborativo y de apoyo mutuo: los mejores resultados se logran compartiendo conocimientos." },
    { nombre: "Comunidad",        icono: "mundo",     descripcion: "Responsabilizarse del impacto social y ambiental de sus operaciones en los entornos donde operan." },
    { nombre: "Respeto",          icono: "corazon",   descripcion: "Valorar la diversidad de ideas y perspectivas, con un trato digno y equitativo hacia colaboradores, socios y clientes." },
  ],

  politicas: [
    {
      id: "privacidad",
      titulo: "Política de privacidad B2B",
      icono: "candado",
      intro:
        "Se aplica a la recopilación, uso, almacenamiento, intercambio y retención de los datos personales asociados a una Cuenta Empresarial de Yahoo.",
      items: [
        { titulo: "Alcance", texto: "Detalla las prácticas de procesamiento de datos asociados a la Cuenta Empresarial cuando se utilizan los Servicios B2B de Yahoo." },
        { titulo: "Acuerdos independientes", texto: "Si existen acuerdos contractuales propios sobre el uso o divulgación de los datos de la cuenta, estos prevalecen sobre la política." },
      ],
    },
    {
      id: "condiciones",
      titulo: "Condiciones de servicio",
      icono: "documento",
      intro: "Establece las reglas legales y contractuales necesarias para acceder a la suite tecnológica de la empresa.",
      items: [
        { titulo: "Autoridad", texto: "Estar autorizado a usar los Servicios según la legislación aplicable; quien actúa en nombre de una entidad declara tener autoridad legal para aceptar los Términos." },
        { titulo: "Indemnización", texto: "El uso comercial o en nombre de una entidad obliga a eximir e indemnizar a Yahoo frente a reclamaciones derivadas del uso de los Servicios." },
        { titulo: "Edad", texto: "Se requiere la edad mínima para usar los Servicios, salvo cuentas Yahoo Family en EE. UU.; el contenido para adultos exige mayoría de edad." },
        { titulo: "Uso de los Servicios", texto: "No se debe hacer un uso indebido ni acceder por métodos distintos a la interfaz proporcionada, ni reutilizarlos con fines comerciales sin autorización." },
        { titulo: "Política contra el abuso", texto: "Se prohíbe el envío de mensajes no solicitados, la actividad comercial no autorizada y cualquier conducta que interrumpa el servicio." },
      ],
    },
    {
      id: "comunidad",
      titulo: "Normas de la comunidad",
      icono: "mensaje",
      intro: "Regulan la moderación de contenido y la interacción entre usuarios, especialmente en espacios como los comentarios de Yahoo Finanzas.",
      items: [
        { titulo: "Cero tolerancia al acoso", texto: "Se prohíben conductas intimidatorias, agresiones verbales, degradaciones y ataques personales sistemáticos." },
        { titulo: "Contenidos prohibidos", texto: "El material que promueva actividades ilegales genera la suspensión inmediata de la cuenta y el reporte a las autoridades." },
      ],
    },
  ],
};