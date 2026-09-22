import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PlaceholderImage } from "@/components/placeholder-image";
import { AccentMark } from "@/components/accent-mark";

export function HeroSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 pt-10 pb-16 md:px-10 md:pt-16 md:pb-24">
      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="flex flex-col justify-center">
          <h1 className="text-balance font-heading text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] font-normal tracking-tight">
            Arquitectura y sistemas que construyen valor.
          </h1>
          <a
            href="#arquitectura"
            className="mt-8 inline-flex w-fit items-center gap-2 border-b border-ink pb-1 font-mono text-xs tracking-[0.1em] uppercase"
          >
            Ver proyectos
            <ArrowRight className="size-3.5" />
          </a>
        </div>

        <div className="relative">
          <PlaceholderImage
            label="Foto de obra — estructura steel frame"
            ratio={4 / 3}
            dark
          />
          <AccentMark className="top-6 -left-3" />
          <span className="absolute right-3 bottom-3 font-mono text-[10px] tracking-[0.1em] text-white/80">
            01 / 05
          </span>
        </div>
      </div>
    </section>
  );
}
