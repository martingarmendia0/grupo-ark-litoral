import { getProyectosDestacados, getSiteSettings } from "@/sanity/queries";
import { HeroSection } from "@/components/sections/hero";
import { IntroPilaresSection } from "@/components/sections/intro-pilares";
import { ProyectosDestacadosSection, type Destacado } from "@/components/sections/proyectos-destacados";
import { EJEMPLOS_CORPORATIVOS, EJEMPLOS_VIVIENDAS } from "@/content/site-content";
import { urlFor } from "@/sanity/image";
import { ComunicacionVisualSection } from "@/components/sections/comunicacion-visual";
import { EmpresaSection } from "@/components/sections/empresa";
import { ConstruccionEnSecoSection } from "@/components/sections/construccion-en-seco";
import { ServiciosSection } from "@/components/sections/servicios";
import { ArquitecturaSection } from "@/components/sections/arquitectura";
import { ReconocimientosSection } from "@/components/sections/reconocimientos";
import { ContactoSection } from "@/components/sections/contacto";

// Destacados: si en Sanity hay proyectos marcados como destacados y con
// fotos, se usan esos; si no, dos obras reales con sus fotos.
const DESTACADOS_DEFAULT: Destacado[] = [
  { key: "gladys", nombre: "Gladys Pastelería", detalle: "Colastiné", imagenes: EJEMPLOS_CORPORATIVOS.find((e) => e.cliente === "Gladys Pastelería")?.imagenes ?? [] },
  { key: "finca", nombre: "Finca Villa Josefina", detalle: "Vivienda familiar y estudio", imagenes: EJEMPLOS_VIVIENDAS.find((e) => e.cliente === "Finca Villa Josefina")?.imagenes ?? [] },
];

export default async function Home() {
  const [proyectosSanity, siteSettings] = await Promise.all([
    getProyectosDestacados(),
    getSiteSettings(),
  ]);
  const desdeSanity: Destacado[] = proyectosSanity
    .map((p) => ({
      key: p._id,
      nombre: p.nombre,
      detalle: p.ubicacion,
      imagenes: (p.imagenes ?? [])
        .map((img) => urlFor(img)?.width(1600).fit("max").url())
        .filter((u): u is string => Boolean(u)),
    }))
    .filter((p) => p.imagenes.length > 0);
  const destacados = desdeSanity.length > 0 ? desdeSanity : DESTACADOS_DEFAULT;
  const comunicacionVisual = siteSettings?.comunicacionVisual ?? [];

  return (
    <>
      <HeroSection />
      <IntroPilaresSection />
      <ProyectosDestacadosSection proyectos={destacados} />
      <ComunicacionVisualSection imagenes={comunicacionVisual} />
      <EmpresaSection />
      <ConstruccionEnSecoSection />
      <ServiciosSection />
      <ArquitecturaSection />
      {/* Prototipos oculto hasta que Ark cierre al menos un modelo:
          reactivar importando PrototiposSection y sumándolo a SECCIONES. */}
      <ReconocimientosSection />
      <ContactoSection />
    </>
  );
}
