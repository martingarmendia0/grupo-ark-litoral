import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { EMPRESA, EQUIPO, JEFES_DE_GRUPO } from "@/content/site-content";

export const metadata: Metadata = {
  title: "La Empresa — Grupo Ark",
  description: EMPRESA.intro,
};

const ANIOS_TRAYECTORIA = new Date().getFullYear() - EMPRESA.fundacion;

export default function EmpresaPage() {
  return (
    <>
      <PageHeader
        eyebrow="La Empresa"
        title="Quiénes Somos"
        intro={EMPRESA.intro}
      />

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-16 md:grid-cols-4 md:gap-8 md:px-10 md:py-20">
          <div className="md:col-span-1">
            <span className="font-serif text-6xl">{ANIOS_TRAYECTORIA}</span>
            <p className="mt-2 font-mono text-[11px] tracking-[0.08em] text-ink-soft uppercase">
              Años de trayectoria
              <br />
              (desde {EMPRESA.fundacion})
            </p>
          </div>
          <div className="flex flex-col gap-5 md:col-span-3">
            <p className="text-ink-soft">{EMPRESA.mision}</p>
            <p className="text-ink-soft">{EMPRESA.transicion}</p>
            {EMPRESA.valores.map((v) => (
              <p key={v.slice(0, 20)} className="text-ink-soft">
                {v}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
          <h2 className="font-serif text-2xl font-normal">Equipo</h2>

          <div className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-3">
            {EQUIPO.map((persona) => (
              <div key={persona.nombre} className="border-t border-line pt-4">
                <h3 className="font-heading text-base font-semibold">
                  {persona.nombre}
                </h3>
                <p className="mt-1 text-sm text-ink-soft">{persona.rol}</p>
                <p className="mt-1 font-mono text-[11px] tracking-[0.04em] text-ink-soft uppercase">
                  {persona.oficina}
                </p>
              </div>
            ))}
          </div>

          <h2 className="mt-16 font-serif text-2xl font-normal">
            Jefes de grupo
          </h2>
          <div className="mt-8 grid gap-x-8 gap-y-6 md:grid-cols-4">
            {JEFES_DE_GRUPO.map((jefe) => (
              <div key={jefe.nombre} className="border-t border-line pt-4">
                <h3 className="font-heading text-sm font-semibold">
                  {jefe.nombre}
                </h3>
                <p className="mt-1 text-sm text-ink-soft">
                  {jefe.especialidad}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
