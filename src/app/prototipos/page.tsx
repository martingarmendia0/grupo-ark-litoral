import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { PendingNote } from "@/components/pending-note";
import { PlaceholderImage } from "@/components/placeholder-image";

export const metadata: Metadata = {
  title: "Prototipos — Grupo Ark",
  description: "Modelos de vivienda prototipados en sistema Steel Frame.",
};

// Los 4 nombres vienen del wireframe de la diseñadora — el sitio actual
// no tiene esta sección. Specs, m² y fotos de cada modelo son contenido
// nuevo que falta confirmar con Ark antes de publicar.
const PROTOTIPOS = [
  { n: "01", nombre: "Domu" },
  { n: "02", nombre: "Modu" },
  { n: "03", nombre: "Lito" },
  { n: "04", nombre: "Corner" },
];

export default function PrototiposPage() {
  return (
    <>
      <PageHeader
        eyebrow="Prototipos"
        title="Modelos prototipados en Steel Frame"
        intro="Sistemas constructivos industrializados que garantizan calidad, precisión y tiempos reducidos de ejecución."
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-[1440px] px-6 py-10 md:px-10">
          <PendingNote>
            Sección nueva del rediseño — el sitio actual no tenía prototipos
            catalogados. Los 4 nombres (Domu / Modu / Lito / Corner) vienen
            del wireframe; faltan m², cantidad de dormitorios, planos y
            fotos reales de cada uno para completar esta página.
          </PendingNote>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {PROTOTIPOS.map((p) => (
              <div key={p.nombre}>
                <PlaceholderImage
                  label={`Planta / render — Prototipo ${p.nombre}`}
                  ratio={3 / 4}
                />
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-mono text-xs text-ink-soft">{p.n}</span>
                  <h2 className="font-heading text-base font-semibold">
                    {p.nombre}
                  </h2>
                </div>
                <p className="mt-1 text-sm text-ink-soft">
                  Datos pendientes de confirmar
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
