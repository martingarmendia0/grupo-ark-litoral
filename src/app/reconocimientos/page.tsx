import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { PendingNote } from "@/components/pending-note";
import { CLIENTES_CORPORATIVOS } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Reconocimientos — Grupo Ark",
  description: "Premios, menciones y clientes que validan la trayectoria de Grupo Ark.",
};

export default function ReconocimientosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reconocimientos"
        title="Premios y menciones"
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-[1440px] px-6 py-10 md:px-10">
          <PendingNote>
            Sección nueva del rediseño — el sitio actual no tiene premios ni
            menciones cargados. Si Ark recibió algún reconocimiento del
            sector, va acá; si no, se puede sacar esta subsección y dejar
            solo "Clientes".
          </PendingNote>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
          <h2 className="font-serif text-2xl font-normal">
            Clientes que validan nuestra trayectoria
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-3 lg:grid-cols-4">
            {CLIENTES_CORPORATIVOS.map((c) => (
              <div
                key={c}
                className="flex min-h-24 items-center justify-center bg-paper p-4 text-center font-heading text-sm"
              >
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
