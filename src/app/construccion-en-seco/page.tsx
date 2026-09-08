import type { Metadata } from "next";
import { SmartImage } from "@/components/placeholder-image";

export const metadata: Metadata = {
  title: "Construcción en Seco — Grupo Ark",
  description:
    "Qué es el sistema Steel Frame y sus ventajas frente a la construcción tradicional.",
};

const VENTAJAS = [
  "Obra más rápida",
  "Menor generación de residuos",
  "Excelente comportamiento térmico y acústico",
  "Estructuras livianas y resistentes",
  "Solución sustentable",
];

export default function ConstruccionEnSecoPage() {
  return (
    <>
      {/* Módulo "01 Ventajas de la Construcción en Seco" tal como está en
          el wireframe: numerador + título + dos párrafos a la izquierda,
          foto con el tick amarillo a la derecha — mismo patrón que usa el
          resto del comp, no un banner genérico. */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-14 md:grid-cols-2 md:gap-16 md:px-10 md:py-20">
          <div className="flex flex-col justify-center">
            <span className="font-mono text-xs text-ink-soft">01</span>
            <h1 className="mt-3 font-serif text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.1] font-normal text-balance">
              Ventajas de la Construcción en Seco
            </h1>
            <p className="mt-6 text-ink-soft">
              El sistema Steel Frame utiliza perfiles de acero galvanizado
              conformados en frío, que permiten construir estructuras
              livianas, resistentes y con excelente comportamiento térmico y
              acústico.
            </p>
            <p className="mt-4 text-ink-soft">
              Es una solución sustentable, con obra más rápida, menor
              generación de residuos y excelente comportamiento térmico y
              acústico.
            </p>
          </div>

          <div className="relative">
            <SmartImage
              label="Foto de obra — estructura Steel Frame"
              ratio={4 / 3}
              dark
            />
            <span
              aria-hidden
              className="absolute top-6 -left-3 h-8 w-8 bg-brand"
              style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0%)" }}
            />
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1440px] px-6 py-14 md:px-10 md:py-16">
          <p className="font-mono text-[11px] tracking-[0.08em] text-ink-soft uppercase">
            Frente a la construcción tradicional
          </p>
          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            {VENTAJAS.map((v) => (
              <span key={v} className="text-ink-soft">
                {v}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
