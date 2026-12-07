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

// Agrupado por área, tal como en el comp de la diseñadora (oct-2026).
export const EQUIPO = [
  { area: "Titular", nombres: ["Arq. Javier Puerto"] },
  { area: "Gerente", nombres: ["Arq. Xiomara Gazze"] },
  { area: "Oficina Técnica", nombres: ["Arq. Victoria Guberman", "Arq. Mauro Yardín", "Arq. M. Belén Espinosa"] },
  { area: "Diseño Gráfico", nombres: ["LDCV Adela Rezza"] },
  { area: "Administración", nombres: ["Vanina Presutti"] },
];

export const CONSTRUCCION_EN_SECO = {
  queEs:
    "La construcción en seco es un sistema constructivo que se apoya en la utilización de componentes previamente diseñadas que se ensamblan entre sí: estructuras metálicas pesadas, placas de rigidización, aislaciones, paneles (Steel Frame), estructura metálica liviana, placas y tabiques (Drywall); sin recurrir a los procesos húmedos tradicionales propios de la construcción convencional. Este sistema permite un control mucho mayor del proceso y una ejecución más precisa desde el primer momento. Esto se traduce en obras notablemente más limpias, con menos polvo, menos residuos y una intervención mucho más ordenada.",
  ventajas: [
    { texto: "Mayor previsibilidad de costos gracias a materiales y procesos estandarizados", icono: "/img/iconos/ventajas/01.jpg" },
    { texto: "Reducción de los tiempos de ejecución", icono: "/img/iconos/ventajas/02.jpg" },
    { texto: "Mayor eficiencia térmica", icono: "/img/iconos/ventajas/03.jpg" },
    { texto: "Etapas de obra más claras, organizadas y eficientes", icono: "/img/iconos/ventajas/04.jpg" },
    { texto: "Menor impacto ambiental, con reducción de la huella de carbono", icono: "/img/iconos/ventajas/05.jpg" },
    { texto: "Posibilidad de ejecutar distintas etapas de la obra en simultáneo", icono: "/img/iconos/ventajas/06.jpg" },
  ],
};

export const SERVICIOS = [
  {
    icono: "/img/iconos/llave-en-mano.jpg",
    titulo: "Proyectos\nLlave en Mano",
    descripcion:
      "Nos ocupamos de todo el proceso, desde la planificación hasta la entrega final. Coordinamos cada etapa para garantizar calidad, eficiencia y cumplimiento de plazos.",
  },
  {
    icono: "/img/iconos/ingenieria.jpg",
    titulo: "Asesoramiento Técnico / Ingeniería",
    descripcion:
      "Brindamos soporte técnico especializado para optimizar cada proyecto. Analizamos soluciones constructivas, resolvemos desafíos técnicos y acompañamos la toma de decisiones.",
  },
  {
    icono: "/img/iconos/computos.jpg",
    titulo: "Cómputos y Presupuestos",
    descripcion:
      "Elaboramos cómputos precisos y presupuestos detallados que permiten planificar la obra con previsibilidad, optimizando recursos y costos.",
  },
  {
    icono: "/img/iconos/arquitectos.jpg",
    titulo: "Soluciones para Arquitectos y Desarrolladores",
    descripcion:
      "Trabajamos como aliados estratégicos de estudios y desarrolladores, aportando experiencia técnica, flexibilidad y soluciones adaptadas a cada proyecto.",
  },
  {
    icono: "/img/iconos/soporte-grafico.jpg",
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
  ubicacion?: string;
  proyecto?: string;
  m2?: string;
  imagenes?: string[];
};

// Fotos en public/img/obras (optimizadas desde la carpeta "Imágenes").
const fotos = (slug: string, nums: string[]) =>
  nums.map((n) => `/img/obras/${slug}-${n}.jpg`);

// Relevado de Catalogo-Particulares.pdf
export const EJEMPLOS_VIVIENDAS: Ejemplo[] = [
  { cliente: "LC67", proyecto: "Ampliación de vivienda familiar", imagenes: fotos("casa-r", ["01", "02", "03", "04"]) },
  { cliente: "SM39", proyecto: "Redistribución de espacios, pisos y mobiliario a medida", m2: "60 m²", imagenes: fotos("sm39", ["01", "02", "03", "04"]) },
  { cliente: "Finca Villa Josefina", proyecto: "Vivienda particular y estudio", m2: "90 m² casa · 40 m² torre", imagenes: fotos("finca-villa-josefina", ["03", "01", "02", "11", "13", "15"]) },
];

// Nombres y ubicaciones definidos por el cliente (oct-2026).
export const EJEMPLOS_CORPORATIVOS: Ejemplo[] = [
  { cliente: "Jeep", ubicacion: "Santa Fe", proyecto: "Nueva concesionaria de autos", imagenes: fotos("jeep-santa-fe", ["02", "01", "03"]) },
  { cliente: "Nation", ubicacion: "Reconquista", proyecto: "Nueva concesionaria de autos", imagenes: fotos("nation-reconquista", ["01", "03b", "03", "04", "05"]) },
  { cliente: "Gladys Pastelería", ubicacion: "Colastiné", proyecto: "Local comercial, producción y oficinas", m2: "940 m²", imagenes: fotos("gladys", ["02", "01", "03", "04", "05", "06", "07", "08", "09"]) },
  { cliente: "Banco de Entre Ríos", ubicacion: "Concordia", proyecto: "Remodelación de sucursal", imagenes: fotos("banco-entre-rios", ["01", "02", "03", "04"]) },
  { cliente: "Paula Cahen D'Anvers", ubicacion: "Ribera Shopping", proyecto: "Remodelación de local comercial", m2: "47 m²", imagenes: fotos("paula-cahen-danvers", ["01", "02", "03", "04", "05"]) },
  { cliente: "Aberturas San José", ubicacion: "Santa Fe", proyecto: "Ampliación de fábrica de aberturas, depósito de materiales y oficinas comerciales", imagenes: fotos("aberturas-san-jose", ["01", "02", "03", "04", "05"]) },
];

export const CATALOGOS = {
  viviendas: "/catalogos/catalogo-viviendas-particulares.pdf",
  corporativos: "/catalogos/catalogo-obras-corporativas.pdf",
  equipamiento: "/catalogos/catalogo-equipamiento.pdf",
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

// Una sola oficina a pedido del cliente — la del catálogo (más reciente).
// Contacto y el footer ("Hablemos") toman este mismo dato, no hay que
// tocar dos lugares.
export const OFICINAS = [
  {
    nombre: "Oficina Central",
    direccion: "Stgo. de Chile 2860, Santa Fe, CP 3000",
    telefono: "+54 0342-4550204",
    telHref: "+543424550204",
  },
];

// Secciones del sitio (single-page). El orden acá es el orden en pantalla
// y el orden del nav — no reordenar sin que lo pida el wireframe.
export const SECCIONES = [
  { id: "empresa", numero: "01", label: "La empresa", bajada: "Experiencia, conocimiento y compromiso en cada proyecto." },
  { id: "construccion-en-seco", numero: "02", label: "Construcción en seco", bajada: "Eficiencia constructiva. Precisión en cada detalle." },
  { id: "servicios", numero: "03", label: "Servicios", bajada: "Soluciones técnicas que impulsan cada proyecto." },
  { id: "arquitectura", numero: "04", label: "Arquitectura", bajada: "Diseño, técnica y funcionalidad en equilibrio." },
  { id: "reconocimientos", numero: "05", label: "Reconocimientos", bajada: "Una trayectoria respaldada por proyectos y confianza." },
  { id: "contacto", numero: "06", label: "Contacto", bajada: "Hablemos de tu próximo proyecto." },
] as const;

export type SeccionId = (typeof SECCIONES)[number]["id"];

// WhatsApp de Ark: botón flotante y formulario de contacto.
export const WHATSAPP = "543425170663";
