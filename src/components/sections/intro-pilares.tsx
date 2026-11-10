import { ArrowRight } from "lucide-react";

const PILLARS = [
  {
    title: "Arquitectura",
    body: "Diseñamos espacios pensados para las personas y su contexto.",
    href: "#arquitectura",
  },
  {
    title: "Ingeniería de Proyecto",
    body: "Desarrollamos soluciones técnicas eficientes y sustentables.",
    href: "#servicios",
  },
  {
    title: "Comunicación Visual",
    body: "Creamos sistemas visuales que potencian e identifican cada obra.",
  },
];

export function IntroPilaresSection() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-16 md:grid-cols-4 md:gap-8 md:px-10 md:py-20">
        <div>
          <p className="text-ink-soft">
            Integramos arquitectura, ingeniería y comunicación visual para
            desarrollar proyectos coherentes, funcionales y duraderos.
          </p>
          <a
            href="#empresa"
            className="mt-6 inline-flex w-fit items-center gap-2 border-b border-ink pb-1 font-mono text-xs tracking-[0.1em] uppercase"
          >
            Conocé el estudio
            <ArrowRight className="size-3.5" />
          </a>
        </div>

        {PILLARS.map((p) => (
          <div key={p.title} className="border-t border-line pt-5 md:border-t-0 md:pt-0">
            <h3 className="font-heading text-sm font-semibold tracking-[0.02em] uppercase">
              {p.title}
            </h3>
            <p className="mt-3 text-sm text-ink-soft">{p.body}</p>
            {p.href && (
            <a
              href={p.href}
              className="mt-4 inline-flex w-fit items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] uppercase"
            >
              Ver más
              <ArrowRight className="size-3" />
            </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
