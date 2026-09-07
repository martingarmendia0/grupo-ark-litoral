/**
 * Contenido real relevado de https://www.grupoarklitoral.com/ (sitio
 * actual), adaptado a la estructura del wireframe de la diseñadora. Todo
 * lo que está acá es texto real de la empresa — no inventado. Lo marcado
 * como "placeholder" en cada página es contenido nuevo del rediseño
 * (Prototipos, Reconocimientos) que el sitio actual no tiene: falta que
 * Ark lo confirme antes de publicar.
 */

export const EMPRESA = {
  fundacion: 2009,
  intro:
    "Grupo Ark es una empresa que nace en 2009 como constructora especializada en Drywall y Steel Framing.",
  mision:
    "Nuestro objetivo es lograr optimizar recursos y garantizar las condiciones de habitabilidad en nuestras obras mediante la utilización de este sistema constructivo.",
  transicion:
    "Esta transición de sistemas constructivos tradicionales hacia sistemas de elementos de acero galvanizados livianos es acompañada por un equipo técnico de profesionales especializados.",
  valores: [
    "Somos un equipo de profesionales comprometidos con la construcción, la utilización racional de recursos y la protección del medio ambiente evaluando el impacto de nuestras obras.",
    "Realizamos proyectos, construimos obras civiles a diferentes escalas y respondemos a los requerimientos de nuestros clientes: corporaciones, particulares y profesionales que aprecien y busquen la diferencia.",
    "Somos una empresa con experiencia, que crea valor en cada una de sus intervenciones, que busca mejorar constantemente y actualizarse a los nuevos métodos y materiales del mercado.",
    "Apostamos a la innovación así como a la capacitación de personal en las ciudades donde operamos, permitiendo así el crecimiento económico y desarrollo local. Somos locales y regionales.",
  ],
};

export const EQUIPO = [
  { nombre: "Javier Puerto", rol: "Arquitecto — Titular", oficina: "Santa Fe" },
  { nombre: "Xiomara Gazze", rol: "Arquitecta — Gerente", oficina: "Santa Fe" },
  { nombre: "Vanina Presutti", rol: "Administración", oficina: "Santa Fe" },
  { nombre: "Victoria Guberman", rol: "Arquitecta — Oficina Técnica", oficina: "Santa Fe" },
  {
    nombre: "María del Rosario Cuevas",
    rol: "Arquitecta — Gerente, Oficina Técnica",
    oficina: "Lincoln (Buenos Aires)",
  },
  { nombre: "Néstor Boero", rol: "Arquitecto — Gerente, Oficina Técnica", oficina: "Sunchales (Santa Fe)" },
  { nombre: "Fernando Moral", rol: "Departamento legal y comercial", oficina: "Santa Fe" },
];

export const JEFES_DE_GRUPO = [
  { nombre: "Hernán Bruno", especialidad: "Steel Frame & Drywall" },
  { nombre: "Diego Franco", especialidad: "Steel Frame & Drywall" },
  { nombre: "David Ramírez", especialidad: "Pintura" },
  { nombre: "Gonzalo Tacca", especialidad: "Construcción tradicional" },
];

export const SERVICIOS = [
  {
    titulo: "Desarrollo de proyectos Llave en Mano",
    descripcion:
      "Nos encargamos de todo el proceso, desde la idea hasta la entrega final, asegurando calidad y cumplimiento en cada etapa.",
  },
  {
    titulo: "Asesoramiento Técnico / Ingeniería",
    descripcion:
      "Brindamos soporte especializado para asegurar la viabilidad técnica y constructiva de cada proyecto.",
  },
  {
    titulo: "Cómputos y Presupuestos",
    descripcion:
      "Desarrollamos cómputos detallados y presupuestos ajustados que brindan previsibilidad y transparencia.",
  },
  {
    titulo: "Soluciones para Arquitectos y Desarrolladores",
    descripcion:
      "Acompañamos a profesionales con soluciones constructivas adaptadas a cada necesidad.",
  },
  {
    titulo: "Soporte Gráfico",
    descripcion:
      "Documentación técnica y gráfica de obra para acompañar cada etapa del proyecto.",
  },
];

export type ProyectoReal = {
  nombre: string;
  tipo: string;
  sistema: string;
  detalle?: string;
  m2?: string;
  anio?: string;
  ubicacion: string;
  cliente: "corporativo" | "particular";
  categoria: "bancos" | "concesionarias" | "publico" | "institucional" | "viviendas";
};

// Relevado de /steelframe — el listado real de obras del sitio actual.
export const PROYECTOS_REALES: ProyectoReal[] = [
  {
    nombre: "Sucursal Isuzu",
    tipo: "Concesionaria",
    sistema: "Obra nueva en sistema Steel Frame y tradicional",
    detalle: "Ingeniería, construcción y dirección de obra",
    ubicacion: "Santa Fe",
    cliente: "corporativo",
    categoria: "concesionarias",
  },
  {
    nombre: "Banco Macro",
    tipo: "Sucursal bancaria",
    sistema: "Obra nueva en sistema Steel Frame",
    detalle: "Ingeniería, construcción y dirección de obra",
    m2: "80 m²",
    ubicacion: "Parque Industrial Alvear, Rosario",
    cliente: "corporativo",
    categoria: "bancos",
  },
  {
    nombre: "CONICET",
    tipo: "Oficinas",
    sistema: "Ampliación en sistema Steel Frame",
    detalle: "Ingeniería, construcción y dirección de obra",
    anio: "2017 — en construcción",
    ubicacion: "Santa Fe Capital",
    cliente: "corporativo",
    categoria: "publico",
  },
  {
    nombre: "Gimnasio Sunchales",
    tipo: "Gimnasio",
    sistema: "Obra nueva en sistema Steel Frame y construcción tradicional",
    detalle: "Ingeniería, construcción y dirección de obra",
    anio: "2016",
    ubicacion: "Sunchales, Santa Fe",
    cliente: "corporativo",
    categoria: "institucional",
  },
  {
    nombre: "Casa CAR",
    tipo: "Vivienda unifamiliar entre medianeras",
    sistema: "Remodelación en sistema Steel Frame",
    anio: "2018",
    ubicacion: "Santa Fe Capital",
    cliente: "particular",
    categoria: "viviendas",
  },
  {
    nombre: "Casa BAL",
    tipo: "Vivienda unifamiliar",
    sistema: "Obra nueva en sistema Steel Frame",
    m2: "204 m²",
    anio: "2016",
    ubicacion: "Santa Fe Capital",
    cliente: "particular",
    categoria: "viviendas",
  },
  {
    nombre: "Casa STA",
    tipo: "Vivienda unifamiliar",
    sistema: "Ampliación en sistema Steel Frame",
    detalle: "Ingeniería, construcción y dirección de obra",
    anio: "2016",
    ubicacion: "Santa Fe Capital",
    cliente: "particular",
    categoria: "viviendas",
  },
  {
    nombre: "Casa FRA",
    tipo: "Vivienda unifamiliar",
    sistema: "Sistema Steel Frame",
    anio: "2014",
    ubicacion: "Santa Fe Capital",
    cliente: "particular",
    categoria: "viviendas",
  },
  {
    nombre: "Casa CHI",
    tipo: "Vivienda unifamiliar",
    sistema: "Remodelación en sistema Steel Frame",
    m2: "204 m²",
    anio: "2016",
    ubicacion: "Santa Fe Capital",
    cliente: "particular",
    categoria: "viviendas",
  },
  {
    nombre: "Casa RIB",
    tipo: "Vivienda unifamiliar",
    sistema: "Obra nueva en sistema Steel Frame",
    m2: "360 m²",
    anio: "2017 — en construcción",
    ubicacion: "San Justo, Santa Fe",
    cliente: "particular",
    categoria: "viviendas",
  },
];

export const ANTEPROYECTOS = ["Casa QUA", "Casa ARE", "Casa QUI", "Casa SPR", "Casa TOS"];

// Relevado de /clientes-corporativos — nombres reales de clientes.
export const CLIENTES_CORPORATIVOS = [
  "Banco Macro",
  "Nuevo Banco de Entre Ríos",
  "Banco Santa Fe",
  "Volkswagen",
  "Peugeot",
  "Isuzu",
  "Jeep",
  "Quick Lane",
  "CONICET",
  "EPE — Energía de Santa Fe",
  "Grupo Bersa",
  "Grupo Nepote",
];

export const OFICINAS = [
  {
    nombre: "Oficina Central — Santa Fe",
    direccion: "Gdor. Vera 3718, Santa Fe, CP 3000",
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
