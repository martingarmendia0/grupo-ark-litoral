/** Callout para secciones del wireframe que el rediseño agrega pero el
 * sitio actual todavía no tiene contenido real — nunca inventamos ese
 * contenido, solo dejamos la estructura lista para cargarlo. */
export function PendingNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-l-2 border-brand bg-brand/10 px-5 py-4 font-mono text-[12px] leading-relaxed text-ink-soft">
      {children}
    </div>
  );
}
