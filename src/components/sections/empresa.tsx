import Image from "next/image";
import { PlaceholderImage } from "@/components/placeholder-image";
import { EMPRESA, EQUIPO } from "@/content/site-content";

export function EmpresaSection() {
  return (
    <section id="empresa" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-16 md:grid-cols-2 md:gap-16 md:px-10 md:py-20">
        <div className="flex flex-col">
          <p className="font-mono text-xs text-ink-soft">01.</p>
          <h2 className="mt-3 font-heading text-[clamp(2rem,4vw,3.25rem)] font-normal">
            La Empresa
          </h2>

          <div className="mt-auto pt-16">
            <Image src="/img/barrita.png" alt="" aria-hidden width={44} height={49} />
            <div className="mt-6 w-16 border-t border-ink" />
            <h3 className="mt-5 font-heading text-sm font-semibold tracking-[0.04em] uppercase">
              Equipo
            </h3>
            <dl className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
              {EQUIPO.map((grupo) => (
                <div key={grupo.area}>
                  <dt className="font-heading font-semibold">{grupo.area}</dt>
                  {grupo.nombres.map((n) => (
                    <dd key={n} className="text-ink-soft">
                      {n}
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
            <div className="mt-6 w-16 border-t border-ink" />
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-5">
            {EMPRESA.parrafos.map((p) => (
              <p key={p.slice(0, 24)} className="text-ink-soft">
                {p}
              </p>
            ))}
          </div>
          {/* TODO: reemplazar por la foto grupal del equipo cuando la pasen. */}
          <PlaceholderImage label="Foto del equipo" ratio={19 / 10} />
        </div>
      </div>
    </section>
  );
}
