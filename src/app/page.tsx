import { getProyectosDestacados, getSiteSettings } from "@/sanity/queries";
import { HeroSection } from "@/components/sections/hero";
import { IntroPilaresSection } from "@/components/sections/intro-pilares";
import { ProyectosDestacadosSection } from "@/components/sections/proyectos-destacados";
import { ComunicacionVisualSection } from "@/components/sections/comunicacion-visual";
import { EmpresaSection } from "@/components/sections/empresa";
import { ConstruccionEnSecoSection } from "@/components/sections/construccion-en-seco";
import { ServiciosSection } from "@/components/sections/servicios";
import { ArquitecturaSection } from "@/components/sections/arquitectura";
import { ReconocimientosSection } from "@/components/sections/reconocimientos";
import { ContactoSection } from "@/components/sections/contacto";

// Fallback mientras no haya proyectos cargados en Sanity (o el CMS no esté
// configurado todavía) — dos obras reales relevadas de grupoarklitoral.com,
// no ejemplos inventados. Reemplazar por lo que carguen en Studio.
const FALLBACK_PROJECTS = [
  { _id: "fallback-1", nombre: "CONICET", ubicacion: "Santa Fe Capital", anio: 2017, imagenes: undefined },
  { _id: "fallback-2", nombre: "Gimnasio Sunchales", ubicacion: "Sunchales, Santa Fe", anio: 2016, imagenes: undefined },
];

export default async function Home() {
  const [proyectosSanity, siteSettings] = await Promise.all([
    getProyectosDestacados(),
    getSiteSettings(),
  ]);
  const proyectos = proyectosSanity.length > 0 ? proyectosSanity : FALLBACK_PROJECTS;
  const comunicacionVisual = siteSettings?.comunicacionVisual ?? [];

  return (
    <>
      <HeroSection />
      <IntroPilaresSection />
      <ProyectosDestacadosSection proyectos={proyectos} />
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
