import Image from "next/image";
import { PREMIOS } from "@/content/site-content";

export function ReconocimientosSection() {
  return (
    <section id="reconocimientos" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
        <span className="font-mono text-xs text-ink-soft">05.</span>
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
        <Image
          src="/img/clientes.jpg"
          alt="Clientes: Quick Lane, Nation, Escobar, Pastelería Gladys, CONICET, Banco Entre Ríos, EPE, DS Store, La Citi Sport, Amiun Toyota, El Emporio de la Construcción, SM Salud, Penguin, Paula Cahen D'Anvers, Grupo Sancor Seguros, Banco Santa Fe, Banco Macro, Aremat, San José Aberturas, Bairesprint"
          width={1600}
          height={646}
          sizes="(min-width: 1440px) 1360px, 100vw"
          className="mt-8 w-full mix-blend-multiply"
        />
      </div>
    </section>
  );
}
