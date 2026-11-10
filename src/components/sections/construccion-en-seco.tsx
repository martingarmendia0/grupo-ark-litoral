import Image from "next/image";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { AccentMark } from "@/components/accent-mark";
import { CONSTRUCCION_EN_SECO } from "@/content/site-content";
import { SectionHeader } from "@/components/section-header";

export function ConstruccionEnSecoSection() {
  return (
    <section id="construccion-en-seco" className="scroll-mt-20 border-t border-line bg-paper-alt">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-16 md:grid-cols-2 md:gap-16 md:px-10 md:py-20">
        <div className="flex flex-col justify-center">
          <SectionHeader id="construccion-en-seco" />
          <h3 className="mt-10 font-heading text-sm font-semibold tracking-[0.02em] uppercase">
            Qué es la Construcción en Seco
          </h3>
          <p className="mt-4 text-ink-soft">{CONSTRUCCION_EN_SECO.queEs}</p>
        </div>

        <div className="relative">
          <AspectRatio ratio={4 / 5} className="overflow-hidden">
            <Image
              src="/img/obras/construccion-en-seco.jpg"
              alt="Obra en construcción en seco: estructura, placas y aislación"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </AspectRatio>
          <AccentMark className="top-6 -left-3" />
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-[1440px] px-6 py-14 md:px-10 md:py-16">
          <h3 className="font-heading text-sm font-semibold tracking-[0.02em] uppercase">
            Ventajas frente a la Construcción Tradicional
          </h3>
          <ul className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {CONSTRUCCION_EN_SECO.ventajas.map((v) => (
              <li key={v.texto} className="flex items-start gap-4 text-sm text-ink-soft">
                <Image
                  src={v.icono}
                  alt=""
                  aria-hidden
                  width={36}
                  height={36}
                  className="shrink-0 mix-blend-multiply"
                />
                <span className="pt-1">{v.texto}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
