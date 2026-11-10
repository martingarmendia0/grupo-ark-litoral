import { Download } from "lucide-react";
import { PlaceholderImage } from "@/components/placeholder-image";
import { Slideshow } from "@/components/slideshow";
import { SectionHeader } from "@/components/section-header";
import {
  ETAPAS_PROYECTO,
  EJEMPLOS_VIVIENDAS,
  EJEMPLOS_CORPORATIVOS,
  CATALOGOS,
  type Ejemplo,
} from "@/content/site-content";

function EjemploCard({ e, i }: { e: Ejemplo; i: number }) {
  return (
    <div>
      {e.imagenes?.length ? (
        <Slideshow images={e.imagenes} alt={[e.cliente, e.ubicacion, e.proyecto].filter(Boolean).join(" — ")} offset={i * 1500} />
      ) : (
        <PlaceholderImage label={`Foto de obra — ${e.cliente}`} ratio={4 / 3} />
      )}
      <h4 className="mt-3 font-heading text-base font-semibold">
        {e.cliente}
        {e.ubicacion && <span className="font-normal text-ink-soft"> — {e.ubicacion}</span>}
      </h4>
      {e.proyecto && <p className="text-sm text-ink-soft">{e.proyecto}</p>}
      {e.m2 && (
        <p className="mt-1 font-mono text-[11px] tracking-[0.04em] text-ink-soft uppercase">
          {e.m2}
        </p>
      )}
    </div>
  );
}

function DescargarCatalogo({
  href,
  children = "Descargar catálogo",
}: {
  href: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={href}
      download
      className="inline-flex w-fit items-center gap-2 border-b border-ink pb-1 font-mono text-xs tracking-[0.1em] uppercase"
    >
      {children}
      <Download className="size-3.5" />
    </a>
  );
}

export function ArquitecturaSection() {
  return (
    <section id="arquitectura" className="scroll-mt-20 border-t border-line bg-paper-alt">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
        <SectionHeader id="arquitectura" />

        {/* Proyecto: las dos etapas, de la idea a la obra */}
        <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-16">
          {ETAPAS_PROYECTO.map((etapa) => (
            <div key={etapa.titulo} className="border-t border-line pt-5">
              <h3 className="font-heading text-base font-semibold">
                {etapa.titulo}
              </h3>
              <p className="mt-3 text-sm text-ink-soft">{etapa.descripcion}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Viviendas Particulares */}
      <div className="border-t border-line">
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <a href={CATALOGOS.viviendas} download>
              <h3 className="font-heading text-2xl font-normal hover:underline">
                Viviendas Particulares
              </h3>
            </a>
            <DescargarCatalogo href={CATALOGOS.viviendas} />
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {EJEMPLOS_VIVIENDAS.map((e, i) => (
              <EjemploCard key={e.cliente} e={e} i={i} />
            ))}
          </div>
        </div>
      </div>

      {/* Obras Corporativas */}
      <div className="border-t border-line">
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <a href={CATALOGOS.corporativos} download>
              <h3 className="font-heading text-2xl font-normal hover:underline">
                Obras Corporativas
              </h3>
            </a>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              <DescargarCatalogo href={CATALOGOS.corporativos} />
              <DescargarCatalogo href={CATALOGOS.equipamiento}>
                Ver catálogo de equipamiento
              </DescargarCatalogo>
            </div>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {EJEMPLOS_CORPORATIVOS.map((e, i) => (
              <EjemploCard key={e.cliente} e={e} i={i} />
            ))}
          </div>
          <p className="mt-8 font-mono text-[11px] tracking-[0.05em] text-ink-soft uppercase">
            Más casos en el catálogo descargable.
          </p>
        </div>
      </div>
    </section>
  );
}
