import { ArrowRight } from "lucide-react";
import { Slideshow } from "@/components/slideshow";

export type Destacado = {
  key: string;
  nombre: string;
  detalle?: string;
  imagenes: string[];
};

export function ProyectosDestacadosSection({ proyectos }: { proyectos: Destacado[] }) {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="font-heading text-2xl font-normal">Proyectos destacados</h2>
          <a
            href="#arquitectura"
            className="hidden items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] uppercase md:inline-flex"
          >
            Ver todos
            <ArrowRight className="size-3" />
          </a>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {proyectos.map((p, i) => (
            <div key={p.key}>
              <Slideshow
                images={p.imagenes}
                alt={p.nombre}
                offset={i * 2000}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <h3 className="mt-3 font-heading text-base font-semibold">{p.nombre}</h3>
              {p.detalle && <p className="text-sm text-ink-soft">{p.detalle}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
