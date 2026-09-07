import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { SmartImage } from "@/components/placeholder-image";

export const metadata: Metadata = {
  title: "Construcción en Seco — Grupo Ark",
  description:
    "Qué es el sistema Steel Frame y sus ventajas frente a la construcción tradicional.",
};

const VENTAJAS = [
  "Obra más rápida que el sistema tradicional",
  "Menor generación de residuos en obra",
  "Excelente comportamiento térmico y acústico",
  "Estructuras livianas y resistentes",
  "Solución sustentable y de menor impacto ambiental",
];

export default function ConstruccionEnSecoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Construcción en Seco"
        title="Qué es la Construcción en Seco"
        intro="El sistema Steel Frame utiliza perfiles de acero galvanizado conformados en frío, que permiten construir estructuras livianas, resistentes y eficientes."
      />

      <section>
        <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-16 md:grid-cols-2 md:gap-16 md:px-10 md:py-20">
          <div>
            <h2 className="font-serif text-2xl font-normal">
              Ventajas frente a la Construcción Tradicional
            </h2>
            <ul className="mt-6 flex flex-col gap-4">
              {VENTAJAS.map((v) => (
                <li
                  key={v}
                  className="border-t border-line pt-4 text-ink-soft"
                >
                  {v}
                </li>
              ))}
            </ul>
          </div>
          <SmartImage
            label="Foto de obra — estructura Steel Frame"
            ratio={4 / 5}
            dark
          />
        </div>
      </section>
    </>
  );
}
