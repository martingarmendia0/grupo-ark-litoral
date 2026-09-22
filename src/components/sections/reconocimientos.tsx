import { PREMIOS, CLIENTES_CORPORATIVOS } from "@/content/site-content";

export function ReconocimientosSection() {
  return (
    <section id="reconocimientos" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
        <span className="font-mono text-xs text-ink-soft">06</span>
        <h2 className="mt-3 font-heading text-[clamp(1.75rem,3.5vw,2.75rem)] font-normal">
          Reconocimientos
        </h2>

        <h3 className="mt-10 font-heading text-sm font-semibold tracking-[0.02em] uppercase">
          Premios y menciones
        </h3>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {PREMIOS.map((p) => (
            <div key={p.proyecto} className="border-t border-line pt-4">
              <p className="font-heading text-sm font-semibold">{p.titulo}</p>
              <p className="mt-1 text-sm text-ink-soft">{p.proyecto}</p>
              <p className="mt-1 font-mono text-[11px] tracking-[0.04em] text-ink-soft uppercase">
                {p.lugar}
              </p>
            </div>
          ))}
        </div>

        <h3 className="mt-16 font-heading text-sm font-semibold tracking-[0.02em] uppercase">
          Clientes que validan nuestra trayectoria
        </h3>
        <div className="mt-6 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-3 lg:grid-cols-4">
          {CLIENTES_CORPORATIVOS.map((c) => (
            <div
              key={c}
              className="flex min-h-24 items-center justify-center bg-paper p-4 text-center font-heading text-sm"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
