/**
 * Contenido real de Grupo Ark. Fuentes, en orden de autoridad:
 * 1. Info-Sitio-GrupoArk.docx — documento de estructura y copy que pasó
 *    el cliente para el rediseño (el más reciente y el que manda).
 * 2. Catalogo-Particulares.pdf / Catalogo-Corporativos.pdf — catálogos
 *    impresos (fechados feb-2026), con casos reales y datos de contacto.
 * 3. grupoarklitoral.com (sitio actual) — solo donde los dos anteriores
 *    no cubren algo (ej. oficinas de Lincoln y Sunchales).
 *
 * OJO: el catálogo lista la oficina central en "Stgo. de Chile 2860,
 * Santa Fe" — distinto de "Gdor. Vera 3718" que figura en el sitio
 * actual. Puede ser una mudanza reciente. Usamos la del catálogo por ser
 * la fuente más nueva, pero hay que confirmarlo con Ark antes de publicar.
 */

export const EMPRESA = {
  fundacion: 2009,
  trayectoria: "más de 15 años",
  parrafos: [
    "Somos especialistas en construcción en seco, con presencia en toda la región litoral. Contamos con un equipo técnico altamente capacitado, comprometido con la innovación, la eficiencia en el uso de los recursos y el respeto por el medio ambiente.",
    "Desarrollamos proyectos de diversas escalas para clientes particulares, corporativos y profesionales que buscan soluciones de calidad y valor agregado. Nuestra trayectoria de más de 15 años, la actualización permanente y un enfoque riguroso en la excelencia nos permiten aportar valor en cada obra y contribuir al desarrollo local en las zonas donde operamos.",
  ],
};

// Del catálogo impreso (más completo que el docx de estructura).
export const EQUIPO = [
  { nombre: "Arq. Hugo Javier Puerto", rol: "Titular" },
  { nombre: "Arq. Xiomara Gazze", rol: "Gerente" },
  { nombre: "David Ramírez", rol: "Gestión Arkitektur" },
  { nombre: "Arq. Victoria Guberman", rol: "Oficina Técnica" },
  { nombre: "Arq. Mauro Yardín", rol: "Oficina Técnica" },
  { nombre: "Arq. María Belén Espinosa", rol: "Oficina Técnica" },
  { nombre: "Arq. Ángela Lucía Budini", rol: "Oficina Técnica" },
  { nombre: "Lic. Adela Rezza", rol: "Diseño Gráfico" },
  { nombre: "Vanina Presutti", rol: "Administración" },
];

export const CONSTRUCCION_EN_SECO = {
  queEs:
    "La construcción en seco es un sistema constructivo que se apoya en la utilización de componentes previamente diseñadas que se ensamblan entre sí: estructuras metálicas pesadas, placas de rigidización, aislaciones, paneles (Steel Frame), estructura metálica liviana, placas y tabiques (Drywall); sin recurrir a los procesos húmedos tradicionales propios de la construcción convencional. Este sistema permite un control mucho mayor del proceso y una ejecución más precisa desde el primer momento. Esto se traduce en obras notablemente más limpias, con menos polvo, menos residuos y una intervención mucho más ordenada.",
  ventajas: [
    "Mejor previsión de costos gracias a materiales estandarizados",
    "Etapas de obra más claras, organizadas y eficientes",
    "Reducción de los tiempos de ejecución",
    "Mayor resistencia térmica",
    "Menor impacto ambiental, reducción de huella de carbono durante todo el ciclo de producción",
    "Posibilidad de desarrollar distintas etapas de la obra en simultáneo",
    "Aceleración de los plazos sin comprometer la calidad",
    "Finalización de las obras en tiempos significativamente menores que los sistemas tradicionales",
    "Solución ágil, eficiente y sustentable",
  ],
};

export const SERVICIOS = [
  {
    titulo: "Proyectos Llave en Mano",
    descripcion:
      "Nos ocupamos de todo el proceso, desde la planificación hasta la entrega final. Coordinamos cada etapa para garantizar calidad, eficiencia y cumplimiento de plazos.",
  },
  {
    titulo: "Asesoramiento Técnico / Ingeniería",
    descripcion:
      "Brindamos soporte técnico especializado para optimizar cada proyecto. Analizamos soluciones constructivas, resolvemos desafíos técnicos y acompañamos la toma de decisiones.",
  },
  {
    titulo: "Cómputos y Presupuestos",
    descripcion:
      "Elaboramos cómputos precisos y presupuestos detallados que permiten planificar la obra con previsibilidad, optimizando recursos y costos.",
  },
  {
    titulo: "Soluciones para Arquitectos y Desarrolladores",
    descripcion:
      "Trabajamos como aliados estratégicos de estudios y desarrolladores, aportando experiencia técnica, flexibilidad y soluciones adaptadas a cada proyecto.",
  },
  {
    titulo: "Soporte Gráfico",
    descripcion:
      "Integramos diseño gráfico e identidad visual para fortalecer la presentación de proyectos y generar una comunicación clara, profesional y coherente.",
  },
];

export const ETAPAS_PROYECTO = [
  {
    titulo: "Anteproyecto",
    descripcion:
      "El anteproyecto es la primera definición del diseño y permite visualizar la propuesta general mediante plantas, vistas e imágenes. Es una instancia de intercambio con el comitente, donde se realizan ajustes hasta alcanzar una propuesta consensuada. Incluye una estimación preliminar de costos y la documentación necesaria para evaluar el proyecto, aclarando que no corresponde a planos municipales. Una vez aprobada esta etapa, se avanza al desarrollo del proyecto.",
  },
  {
    titulo: "Proyecto e Ingeniería",
    descripcion:
      "Esta etapa desarrolla la propuesta definitiva con toda la documentación necesaria para su ejecución. Comprende el legajo ejecutivo, el cómputo y presupuesto final, detalles constructivos, modelo 3D y la ingeniería estructural del sistema constructivo elegido. Se entregan planos técnicos, memorias de cálculo, planillas de materiales y toda la documentación ejecutiva en formato digital (PDF), lista para la construcción.",
  },
];

export type Ejemplo = {
  cliente: string;
  proyecto: string;
  m2?: string;
};

// Relevado de Catalogo-Particulares.pdf
export const EJEMPLOS_VIVIENDAS: Ejemplo[] = [
  { cliente: "Casa R", proyecto: "Vivienda familiar", m2: "197 m² casa · 61 m² galería" },
  { cliente: "SM39", proyecto: "Redistribución de espacios, pisos y mobiliario a medida", m2: "60 m²" },
  { cliente: "Finca Villa Josefina", proyecto: "Vivienda familiar y estudio", m2: "90 m² casa · 40 m² torre" },
];

// Relevado de Catalogo-Corporativos.pdf
export const EJEMPLOS_CORPORATIVOS: Ejemplo[] = [
  { cliente: "Gradys Pastelería", proyecto: "Local comercial, producción y oficinas", m2: "940 m²" },
  { cliente: "BERSA", proyecto: "Refacción de sucursales Federal y Concordia" },
  { cliente: "Banco Macro", proyecto: "Sucursal bancaria", m2: "200 m²" },
  { cliente: "Nation", proyecto: "Concesionaria RAM y Jeep", m2: "1.500 m²" },
  { cliente: "FIAT", proyecto: "Concesionaria — entrega 0km, service y taller", m2: "2.400 m²" },
  { cliente: "Tzará", proyecto: "Refacción de local comercial", m2: "200 m²" },
];

export const CATALOGOS = {
  viviendas: "/catalogos/catalogo-viviendas-particulares.pdf",
  corporativos: "/catalogos/catalogo-obras-corporativas.pdf",
};

// El wireframe original nombraba los prototipos Domu/Modu/Lito/Corner; el
// documento de estructura (más nuevo) los renombró a Domu1-4. Usamos esta
// última versión — confirmar con Ark cuál es el nombre definitivo.
export const PROTOTIPOS = ["Domu1", "Domu2", "Domu3", "Domu4"];

// Reales, del documento de estructura.
export const PREMIOS = [
  {
    titulo: "Mención Honorífica en Concurso Provincial de Anteproyectos",
    proyecto: "Nuevo Edificio Escuela de Educación Técnica N° 712",
    lugar: "Timbúes, Santa Fe",
  },
  {
    titulo: "Mención Honorífica en Concurso Provincial de Anteproyectos",
    proyecto: "Edificio Nueva Sede FAENI",
    lugar: "Rosario, Santa Fe",
  },
];

export const CLIENTES_CORPORATIVOS = [
  "Banco Macro",
  "Nuevo Banco de Entre Ríos",
  "Banco Santa Fe",
  "Volkswagen",
  "Peugeot",
  "Isuzu",
  "Jeep",
  "FIAT",
  "Quick Lane",
  "CONICET",
  "EPE — Energía de Santa Fe",
  "Grupo Bersa",
  "Grupo Nepote",
];

export const OFICINAS = [
  {
    nombre: "Oficina Central — Santa Fe",
    direccion: "Stgo. de Chile 2860, Santa Fe, CP 3000",
    telefono: "+54 0342-4550204",
    telHref: "+543424550204",
  },
  {
    nombre: "Oficina Técnica — Lincoln (Buenos Aires)",
    direccion: "Vélez Sarsfield 116, Lincoln, CP 6070",
    telefono: "+54 2355 431225",
    telHref: "+542355431225",
  },
  {
    nombre: "Oficina Técnica — Sunchales (Santa Fe)",
    direccion: "1° de Mayo 68, Sunchales, CP 2322",
    telefono: "+54 3493 663811",
    telHref: "+543493663811",
  },
];

// Secciones del sitio (single-page). El orden acá es el orden en pantalla
// y el orden del nav — no reordenar sin que lo pida el wireframe.
export const SECCIONES = [
  { id: "empresa", label: "La Empresa" },
  { id: "construccion-en-seco", label: "Construcción en Seco" },
  { id: "servicios", label: "Servicios" },
  { id: "arquitectura", label: "Arquitectura" },
  { id: "prototipos", label: "Prototipos" },
  { id: "reconocimientos", label: "Reconocimientos" },
  { id: "contacto", label: "Contacto" },
];
