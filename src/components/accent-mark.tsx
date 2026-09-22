import { cn } from "@/lib/utils";

/**
 * El paralelogramo amarillo del isotipo de Grupo Ark, reutilizado como
 * acento decorativo sobre las fotos. Ángulo e inclinación medidos en
 * píxeles directo del ícono en la esquina superior izquierda del
 * wireframe (uxui-arc.jpeg): la franja se angosta hacia arriba-izquierda
 * y se ensancha hacia abajo-derecha, no al revés.
 */
export function AccentMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("absolute h-16 w-9 bg-brand", className)}
      style={{ clipPath: "polygon(0% 0%, 30% 0%, 70% 100%, 40% 100%)" }}
    />
  );
}
