// Logo de Grupo Ark redibujado en SVG a partir del isotipo que pasó el
// cliente (colores muestreados del archivo original), con el wordmark al
// costado como en la esquina superior izquierda del wireframe.
export function ArkIsotipo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 768 720" className={className} aria-hidden>
      <polygon points="165,25 272,245 48,245" fill="#018A99" />
      <polygon points="215,0 410,0 705,550 510,550" fill="#FDE303" />
      <polygon points="225,598 715,598 645,720 225,720" fill="#26271F" />
    </svg>
  );
}

export function ArkLogo() {
  return (
    <span className="flex items-end gap-1.5">
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[8px] font-bold tracking-[0.12em] text-[#018A99]">
          GRUPO
        </span>
        <span className="font-heading text-[26px] font-bold tracking-tight text-[#018A99]">
          ARK
        </span>
        <span className="mt-0.5 font-mono text-[6px] tracking-[0.08em] text-[#26271F]">
          CONSTRUCCIONES EN SECO
        </span>
      </span>
      <ArkIsotipo className="h-9 w-auto" />
    </span>
  );
}
