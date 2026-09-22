import { PlaceholderImage } from "@/components/placeholder-image";
import { EMPRESA, EQUIPO } from "@/content/site-content";

export function EmpresaSection() {
  return (
    <section id="empresa" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
        <p className="font-mono text-xs text-ink-soft">01</p>
        <h2 className="mt-3 font-heading text-[clamp(1.75rem,3.5vw,2.75rem)] font-normal">
          La Empresa
        </h2>

        <div className="mt-10 grid gap-10 md:grid-cols-4 md:gap-8">
          <div className="md:col-span-1">
            <span className="font-heading text-5xl">{EMPRESA.trayectoria}</span>
            <p className="mt-2 font-mono text-[11px] tracking-[0.08em] text-ink-soft uppercase">
              de trayectoria
            </p>
          </div>
          <div className="flex flex-col gap-5 md:col-span-3">
            {EMPRESA.parrafos.map((p) => (
              <p key={p.slice(0, 24)} className="text-ink-soft">
                {p}
              </p>
            ))}
          </div>
        </div>

        <h3 className="mt-16 font-heading text-sm font-semibold tracking-[0.02em] uppercase">
          Equipo
        </h3>
        <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {EQUIPO.map((persona) => (
            <div key={persona.nombre}>
              <PlaceholderImage label={persona.nombre} ratio={3 / 4} />
              <h4 className="mt-3 font-heading text-sm font-semibold">
                {persona.nombre}
              </h4>
              <p className="mt-1 text-sm text-ink-soft">{persona.rol}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
