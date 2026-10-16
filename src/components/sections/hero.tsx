import Image from "next/image";
import { AccentMark } from "@/components/accent-mark";

// Recorte diagonal del borde izquierdo de la foto, como en el comp.
// La barrita va apoyada sobre esa diagonal, a ~40% de la altura.
const CLIP = "polygon(0 0, 100% 0, 100% 100%, 44% 100%)";

export function HeroSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 pt-10 pb-16 md:px-10 md:pt-12 md:pb-20">
      <div className="relative flex flex-col gap-10 md:block md:h-[min(60vw,640px)]">
        <h1 className="relative z-10 max-w-[13ch] text-balance font-heading text-[clamp(2.25rem,5vw,4rem)] leading-[1.1] font-normal tracking-tight md:absolute md:top-1/2 md:left-[4%] md:-translate-y-1/2">
          Arquitectura y sistemas que construyen valor
        </h1>

        <div className="relative aspect-[4/3] w-full md:absolute md:top-0 md:right-[4%] md:aspect-auto md:h-full md:w-[60%]">
          <div className="absolute inset-0" style={{ clipPath: CLIP }}>
            <Image
              src="/img/home-steel-frame.jpg"
              alt="Estructura de Steel Frame en obra"
              fill
              priority
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-cover grayscale"
            />
          </div>
          <AccentMark className="top-[40%] left-[17.6%] -translate-x-1/2 -translate-y-1/2" />
        </div>

        <div
          aria-hidden
          className="hidden flex-col items-center gap-2 font-mono text-[10px] text-ink-soft md:absolute md:top-1/2 md:right-0 md:flex md:-translate-y-1/2"
        >
          <span>01</span>
          <span className="h-20 w-px bg-ink-soft/60" />
          <span>05</span>
        </div>
      </div>
    </section>
  );
}
