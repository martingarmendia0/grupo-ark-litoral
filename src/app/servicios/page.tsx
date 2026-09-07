import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { SERVICIOS } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Servicios — Grupo Ark",
  description: "Soluciones integrales para cada etapa del proyecto.",
};

export default function ServiciosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Servicios"
        title="Brindamos soluciones integrales para cada etapa del proyecto"
        intro="Con un enfoque técnico, eficiente y orientado a resultados."
      />

      <section>
        <div className="mx-auto grid max-w-[1440px] gap-8 px-6 py-16 md:grid-cols-2 md:px-10 md:py-20 lg:grid-cols-3">
          {SERVICIOS.map((s, i) => (
            <div key={s.titulo} className="border-t border-line pt-5">
              <span className="font-mono text-xs text-ink-soft">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-3 font-heading text-base font-semibold">
                {s.titulo}
              </h2>
              <p className="mt-3 text-sm text-ink-soft">{s.descripcion}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
