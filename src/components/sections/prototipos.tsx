import { PendingNote } from "@/components/pending-note";
import { PlaceholderImage } from "@/components/placeholder-image";
import { PROTOTIPOS } from "@/content/site-content";

export function PrototiposSection() {
  return (
    <section id="prototipos" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
        <span className="font-mono text-xs text-ink-soft">05.</span>
        <h2 className="mt-3 font-heading text-[clamp(1.75rem,3.5vw,2.75rem)] font-normal">
          Prototipos
        </h2>
        <p className="mt-4 max-w-xl text-ink-soft">
          Sistemas constructivos industrializados que garantizan calidad,
          precisión y tiempos reducidos de ejecución.
        </p>

        <div className="mt-8">
          <PendingNote>
            Sección condicionada — según el documento de estructura, se
            publica &quot;si se logra cerrar al menos un modelo&quot;. Los
            nombres (Domu1 a Domu4) están confirmados; faltan m²,
            dormitorios, plantas y fotos reales de cada uno.
          </PendingNote>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROTOTIPOS.map((nombre, i) => (
            <div key={nombre}>
              <PlaceholderImage
                label={`Planta / render — ${nombre}`}
                ratio={3 / 4}
              />
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-mono text-xs text-ink-soft">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading text-base font-semibold">
                  {nombre}
                </h3>
              </div>
              <p className="mt-1 text-sm text-ink-soft">
                Datos pendientes de confirmar
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
