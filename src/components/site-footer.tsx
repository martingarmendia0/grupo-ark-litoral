import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1440px] px-6 py-10 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.08em] text-ink-soft uppercase">
              Hablemos
            </p>
            <div className="mt-3 flex flex-col gap-1 font-heading text-xl md:flex-row md:items-baseline md:gap-6">
              <Link
                href="mailto:info@grupoark.com"
                className="hover:underline underline-offset-4"
              >
                info@grupoark.com
              </Link>
              <Link
                href="tel:+543421234567"
                className="hover:underline underline-offset-4"
              >
                +54 342 123 4567
              </Link>
              <span className="text-ink-soft">Santa Fe, Argentina</span>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.08em] uppercase">
            <Link
              href="https://instagram.com"
              aria-label="Instagram"
              className="flex size-9 items-center justify-center border border-line text-ink-soft transition-colors hover:border-ink hover:text-ink"
            >
              IG
            </Link>
            <Link
              href="https://linkedin.com"
              aria-label="LinkedIn"
              className="flex size-9 items-center justify-center border border-line text-ink-soft transition-colors hover:border-ink hover:text-ink"
            >
              LI
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-5 font-mono text-[10px] tracking-[0.05em] text-ink-soft uppercase md:flex-row md:items-center md:justify-between">
          <span>© Grupo Ark {new Date().getFullYear()}</span>
          <span>31.6333° S, 60.7000° W</span>
          <span>Tipografía: Fresna Sans (pendiente de archivos — reemplazo temporal Archivo / Public Sans)</span>
        </div>
      </div>
    </footer>
  );
}
