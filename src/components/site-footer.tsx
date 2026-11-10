import Link from "next/link";
import { OFICINAS } from "@/content/site-content";

const oficina = OFICINAS[0];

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
                href="mailto:info@grupoarklitoral.com.ar"
                className="hover:underline underline-offset-4"
              >
                info@grupoarklitoral.com.ar
              </Link>
              <Link
                href={`tel:${oficina.telHref}`}
                className="hover:underline underline-offset-4"
              >
                {oficina.telefono}
              </Link>
              <span className="text-ink-soft">{oficina.direccion}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="https://www.instagram.com/grupoarklitoral/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex size-9 items-center justify-center border border-line text-ink-soft transition-colors hover:border-ink hover:text-ink"
            >
              <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
            </Link>
            <Link
              // TODO: falta la URL de LinkedIn de Grupo Ark.
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex size-9 items-center justify-center border border-line text-ink-soft transition-colors hover:border-ink hover:text-ink"
            >
              <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C21.6 8.65 22 11.2 22 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21h-4V9Z" /></svg>
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-5 font-mono text-[10px] tracking-[0.05em] text-ink-soft uppercase md:flex-row md:items-center md:justify-between">
          <span>© Grupo Ark {new Date().getFullYear()}</span>
          <span>31.6333° S, 60.7000° W</span>
          <span>Tipografía: Fedra Sans (Typotheque)</span>
        </div>
      </div>
    </footer>
  );
}
