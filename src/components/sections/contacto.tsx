import { OFICINAS } from "@/content/site-content";
import { SectionHeader } from "@/components/section-header";
import { ContactoForm } from "@/components/contacto-form";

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

          <ContactoForm />
        </div>
      </div>
    </section>
  );
}
