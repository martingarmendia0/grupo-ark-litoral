import { SERVICIOS } from "@/content/site-content";

export function ServiciosSection() {
  return (
    <section id="servicios" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
        <span className="font-mono text-xs text-ink-soft">03</span>
        <h2 className="mt-3 font-heading text-[clamp(1.75rem,3.5vw,2.75rem)] font-normal">
          Servicios
        </h2>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICIOS.map((s, i) => (
            <div key={s.titulo} className="border-t border-line pt-5">
              <span className="font-mono text-xs text-ink-soft">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-heading text-base font-semibold">
                {s.titulo}
              </h3>
              <p className="mt-3 text-sm text-ink-soft">{s.descripcion}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
