import { OFICINAS } from "@/content/site-content";
import { SectionHeader } from "@/components/section-header";

export function ContactoSection() {
  return (
    <section id="contacto" className="scroll-mt-20 border-t border-line bg-paper-alt">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
        <SectionHeader id="contacto" />

        <div className="mt-12 grid gap-14 md:grid-cols-2">
          <div className="flex flex-col gap-8">
            {OFICINAS.map((o) => (
              <div key={o.nombre} className="border-t border-line pt-4">
                <h3 className="font-heading text-sm font-semibold uppercase">
                  {o.nombre}
                </h3>
                <p className="mt-2 text-sm text-ink-soft">{o.direccion}</p>
                <a
                  href={`tel:${o.telHref}`}
                  className="mt-1 inline-block font-mono text-xs tracking-[0.04em] hover:underline"
                >
                  {o.telefono}
                </a>
              </div>
            ))}
            <div className="border-t border-line pt-4">
              <h3 className="font-heading text-sm font-semibold uppercase">
                Email
              </h3>
              <a
                href="mailto:info@grupoarklitoral.com.ar"
                className="mt-2 inline-block text-sm hover:underline"
              >
                info@grupoarklitoral.com.ar
              </a>
            </div>
          </div>

          {/* TODO: sin backend todavía — falta decidir a dónde llega esta
              consulta (email, planilla, CRM) antes de publicar. Ver
              conversación sobre Convex/Supabase pendiente de definir. */}
          <form className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="nombre"
                className="font-mono text-[11px] tracking-[0.05em] text-ink-soft uppercase"
              >
                Nombre y empresa
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                className="border border-line bg-paper px-3 py-2.5 text-sm"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="telefono"
                className="font-mono text-[11px] tracking-[0.05em] text-ink-soft uppercase"
              >
                Teléfono
              </label>
              <div className="flex">
                <span className="flex items-center border border-r-0 border-line px-3 font-mono text-sm text-ink-soft">
                  +54
                </span>
                <input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  className="w-full border border-line bg-paper px-3 py-2.5 text-sm"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="mensaje"
                className="font-mono text-[11px] tracking-[0.05em] text-ink-soft uppercase"
              >
                Contanos tu proyecto
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={5}
                className="border border-line bg-paper px-3 py-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              className="mt-2 bg-ink px-6 py-3 text-center font-mono text-xs tracking-[0.1em] text-paper uppercase"
            >
              Enviar consulta
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
