import { ArrowRight } from "lucide-react";
import { SmartImage } from "@/components/placeholder-image";
import type { SanityImageSource } from "@sanity/image-url";

export function ComunicacionVisualSection({
  imagenes,
}: {
  imagenes: SanityImageSource[];
}) {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-10 md:grid-cols-4 md:gap-8">
          <div>
            <h2 className="font-heading text-2xl font-normal">
              Comunicación Visual
            </h2>
            <p className="mt-4 text-sm text-ink-soft">
              Desarrollamos sistemas visuales que ordenan, identifican y
              potencian cada obra.
            </p>
            <a
              href="#servicios"
              className="mt-6 inline-flex w-fit items-center gap-2 border-b border-ink pb-1 font-mono text-xs tracking-[0.1em] uppercase"
            >
              Ver más
              <ArrowRight className="size-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4 md:col-span-3 md:grid-cols-4">
            {["Señalética", "Papelería", "Wayfinding", "Identidad de obra"].map(
              (label, i) => (
                <SmartImage
                  key={label}
                  image={imagenes[i]}
                  label={label}
                  ratio={3 / 4}
                  dark={i === 1 && !imagenes[i]}
                />
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
