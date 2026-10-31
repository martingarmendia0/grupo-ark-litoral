import { SECCIONES, type SeccionId } from "@/content/site-content";

// Número, título y bajada salen de SECCIONES: un solo lugar para editarlos
// y siempre coinciden con el menú.
export function SectionHeader({ id }: { id: SeccionId }) {
  const s = SECCIONES.find((x) => x.id === id)!;
  return (
    <header>
      <p className="font-mono text-xs text-ink-soft">{s.numero}.</p>
      <h2 className="mt-3 font-heading text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] font-normal">
        {s.label}
      </h2>
      <p className="mt-3 max-w-xl text-lg text-ink-soft">{s.bajada}</p>
    </header>
  );
}
