import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PlaceholderImage, SmartImage } from "@/components/placeholder-image";
import { getProyectosDestacados, getSiteSettings } from "@/sanity/queries";

const PILLARS = [
  {
    n: "01",
    title: "Arquitectura",
    body: "Diseñamos espacios pensados para las personas y su contexto.",
    href: "/arquitectura",
  },
  {
    n: "02",
    title: "Ingeniería de Proyecto",
    body: "Desarrollamos soluciones técnicas eficientes y sustentables.",
    href: "/servicios",
  },
  {
    n: "03",
    title: "Comunicación Visual",
    body: "Creamos sistemas visuales que potencian e identifican cada obra.",
    href: "/servicios",
  },
];

// Fallback mientras no haya proyectos cargados en Sanity (o el CMS no esté
// configurado todavía) — dos obras reales relevadas de grupoarklitoral.com,
// no ejemplos inventados. Reemplazar por lo que carguen en Studio.
const FALLBACK_PROJECTS = [
  { _id: "fallback-1", nombre: "CONICET", ubicacion: "Santa Fe Capital", anio: 2017, imagenes: undefined },
  { _id: "fallback-2", nombre: "Gimnasio Sunchales", ubicacion: "Sunchales, Santa Fe", anio: 2016, imagenes: undefined },
];

export default async function Home() {
  const [proyectosSanity, siteSettings] = await Promise.all([
    getProyectosDestacados(),
    getSiteSettings(),
  ]);
  const proyectos = proyectosSanity.length > 0 ? proyectosSanity : FALLBACK_PROJECTS;
  const comunicacionVisual = siteSettings?.comunicacionVisual ?? [];

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-[1440px] px-6 pt-10 pb-16 md:px-10 md:pt-16 md:pb-24">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col justify-center">
            <h1 className="text-balance font-serif text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] font-normal tracking-tight">
              Arquitectura y sistemas que construyen valor.
            </h1>
            <Link
              href="/arquitectura"
              className="mt-8 inline-flex w-fit items-center gap-2 border-b border-ink pb-1 font-mono text-xs tracking-[0.1em] uppercase"
            >
              Ver proyectos
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="relative">
            <PlaceholderImage
              label="Foto de obra — estructura steel frame"
              ratio={4 / 3}
              dark
            />
            <span
              aria-hidden
              className="absolute top-6 -left-3 h-8 w-8 bg-brand"
              style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0%)" }}
            />
            <span className="absolute right-3 bottom-3 font-mono text-[10px] tracking-[0.1em] text-white/80">
              01 / 05
            </span>
          </div>
        </div>
      </section>

      {/* Intro + pilares */}
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-16 md:grid-cols-4 md:gap-8 md:px-10 md:py-20">
          <div>
            <p className="text-ink-soft">
              Integramos arquitectura, ingeniería y comunicación visual para
              desarrollar proyectos coherentes, funcionales y duraderos.
            </p>
            <Link
              href="/empresa"
              className="mt-6 inline-flex w-fit items-center gap-2 border-b border-ink pb-1 font-mono text-xs tracking-[0.1em] uppercase"
            >
              Conocé el estudio
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          {PILLARS.map((p) => (
            <div key={p.n} className="border-t border-line pt-5 md:border-t-0 md:pt-0">
              <span className="font-mono text-xs text-ink-soft">{p.n}</span>
              <h3 className="mt-3 font-heading text-sm font-semibold tracking-[0.02em] uppercase">
                {p.title}
              </h3>
              <p className="mt-3 text-sm text-ink-soft">{p.body}</p>
              <Link
                href={p.href}
                className="mt-4 inline-flex w-fit items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] uppercase"
              >
                Ver más
                <ArrowRight className="size-3" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Proyectos destacados */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="font-serif text-2xl font-normal">
              Proyectos destacados
            </h2>
            <Link
              href="/arquitectura"
              className="hidden items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] uppercase md:inline-flex"
            >
              Ver todos
              <ArrowRight className="size-3" />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {proyectos.map((proj) => (
              <div key={proj._id}>
                <SmartImage
                  image={proj.imagenes?.[0]}
                  label={`Foto de obra — ${proj.nombre}`}
                  ratio={4 / 3}
                />
                <div className="mt-3 flex items-baseline justify-between">
                  <h3 className="font-heading text-base font-semibold">
                    {proj.nombre}
                  </h3>
                  <span className="font-mono text-xs text-ink-soft">{proj.anio}</span>
                </div>
                <p className="text-sm text-ink-soft">{proj.ubicacion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comunicación visual */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
          <div className="grid gap-10 md:grid-cols-4 md:gap-8">
            <div>
              <h2 className="font-serif text-2xl font-normal">
                Comunicación Visual
              </h2>
              <p className="mt-4 text-sm text-ink-soft">
                Desarrollamos sistemas visuales que ordenan, identifican y
                potencian cada obra.
              </p>
              <Link
                href="/servicios"
                className="mt-6 inline-flex w-fit items-center gap-2 border-b border-ink pb-1 font-mono text-xs tracking-[0.1em] uppercase"
              >
                Ver más
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 md:col-span-3 md:grid-cols-4">
              {["Señalética", "Papelería", "Wayfinding", "Identidad de obra"].map(
                (label, i) => (
                  <SmartImage
                    key={label}
                    image={comunicacionVisual[i]}
                    label={label}
                    ratio={3 / 4}
                    dark={i === 1 && !comunicacionVisual[i]}
                  />
                )
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
