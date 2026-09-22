import { ArrowRight } from "lucide-react";
import { SmartImage } from "@/components/placeholder-image";
import type { SanityProyecto } from "@/sanity/queries";

export function ProyectosDestacadosSection({
  proyectos,
}: {
  proyectos: SanityProyecto[];
}) {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="font-heading text-2xl font-normal">
            Proyectos destacados
          </h2>
          <a
            href="#arquitectura"
            className="hidden items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] uppercase md:inline-flex"
          >
            Ver todos
            <ArrowRight className="size-3" />
          </a>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {proyectos.map((proj) => (
            <div key={proj._id}>
              <SmartImage
                image={proj.imagenes?.[0]}
                label={`Foto de obra — ${proj.nombre}`}
                ratio={4 / 3}
              />
              <div className="mt-3 flex items-baseline justify-between">
                <h3 className="font-heading text-base font-semibold">
                  {proj.nombre}
                </h3>
                <span className="font-mono text-xs text-ink-soft">{proj.anio}</span>
              </div>
              <p className="text-sm text-ink-soft">{proj.ubicacion}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
