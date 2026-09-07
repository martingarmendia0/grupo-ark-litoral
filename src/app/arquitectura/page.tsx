import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { SmartImage } from "@/components/placeholder-image";
import { PROYECTOS_REALES, ANTEPROYECTOS, type ProyectoReal } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Arquitectura — Grupo Ark",
  description:
    "Obras corporativas y viviendas construidas en sistema Steel Frame por Grupo Ark.",
};

function ProjectCard({ p }: { p: ProyectoReal }) {
  return (
    <div>
      <SmartImage label={`Foto de obra — ${p.nombre}`} ratio={4 / 3} />
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="font-heading text-base font-semibold">{p.nombre}</h3>
        {p.anio && (
          <span className="shrink-0 font-mono text-xs text-ink-soft">
            {p.anio}
          </span>
        )}
      </div>
      <p className="text-sm text-ink-soft">{p.tipo}</p>
      <p className="mt-1 text-sm text-ink-soft">{p.sistema}</p>
      <p className="mt-1 font-mono text-[11px] tracking-[0.04em] text-ink-soft uppercase">
        {p.ubicacion}
        {p.m2 ? ` · ${p.m2}` : ""}
      </p>
    </div>
  );
}

export default function ArquitecturaPage() {
  const corporativas = PROYECTOS_REALES.filter((p) => p.cliente === "corporativo");
  const viviendas = PROYECTOS_REALES.filter((p) => p.cliente === "particular");

  return (
    <>
      <PageHeader
        eyebrow="Arquitectura"
        title="Obras corporativas y viviendas"
        intro="Un recorrido por los proyectos que construimos en sistema Steel Frame, para clientes corporativos y particulares."
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
          <h2 className="font-serif text-2xl font-normal">Obras Corporativas</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {corporativas.map((p) => (
              <ProjectCard key={p.nombre} p={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
          <h2 className="font-serif text-2xl font-normal">Viviendas</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {viviendas.map((p) => (
              <ProjectCard key={p.nombre} p={p} />
            ))}
          </div>

          <p className="mt-10 font-mono text-[11px] tracking-[0.05em] text-ink-soft uppercase">
            Anteproyectos en desarrollo: {ANTEPROYECTOS.join(" · ")}
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-4 px-6 py-16 md:px-10 md:py-20">
          <h2 className="font-serif text-2xl font-normal">¿Tenés un proyecto en mente?</h2>
          <p className="max-w-xl text-ink-soft">
            Contanos qué necesitás construir y armamos una propuesta a medida.
          </p>
          <Link
            href="/contacto"
            className="mt-2 inline-flex w-fit items-center gap-2 border-b border-ink pb-1 font-mono text-xs tracking-[0.1em] uppercase"
          >
            Contactanos
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </section>
    </>
  );
}
