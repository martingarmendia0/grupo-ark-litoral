import { cn } from "@/lib/utils";

/**
 * El paralelogramo amarillo del isotipo de Grupo Ark, reutilizado como
 * acento decorativo sobre las fotos — reemplaza el triángulo genérico
 * que había antes, que no tenía relación con el logo real de la marca.
 */
export function AccentMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("absolute h-9 w-14 bg-brand", className)}
      style={{ clipPath: "polygon(35% 0%, 100% 0%, 65% 100%, 0% 100%)" }}
    />
  );
}
