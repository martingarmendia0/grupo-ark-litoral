import Image from "next/image";
import type { SanityImageSource } from "@sanity/image-url";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { urlFor } from "@/sanity/image";
import { cn } from "@/lib/utils";

/**
 * Sustituto visual honesto para fotografía de obra real que todavía no
 * tenemos. Nunca se debe confundir con una foto: textura de trama diagonal
 * + etiqueta de lo que va ahí. Reemplazar por <Image> cuando haya material.
 */
export function PlaceholderImage({
  label,
  ratio = 4 / 3,
  className,
  dark = false,
}: {
  label: string;
  ratio?: number;
  className?: string;
  dark?: boolean;
}) {
  return (
    <AspectRatio
      ratio={ratio}
      className={cn(
        "relative overflow-hidden border border-line",
        dark ? "bg-ink" : "bg-line/40",
        className
      )}
    >
      <div
        className={cn(
          "absolute inset-0",
          dark
            ? "bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.06),rgba(255,255,255,0.06)_1px,transparent_1px,transparent_10px)]"
            : "bg-[repeating-linear-gradient(135deg,rgba(28,28,28,0.06),rgba(28,28,28,0.06)_1px,transparent_1px,transparent_10px)]"
        )}
      />
      <span
        className={cn(
          "absolute bottom-2 left-2 border px-2 py-1 font-mono text-[10px] tracking-wide uppercase",
          dark
            ? "border-white/20 bg-ink/80 text-white/70"
            : "border-line bg-paper/90 text-ink-soft"
        )}
      >
        {label}
      </span>
    </AspectRatio>
  );
}

/**
 * Muestra la imagen real de Sanity si vino cargada; si no, cae al
 * placeholder de trama diagonal. Así la home funciona hoy (sin CMS
 * configurado todavía) y empieza a mostrar fotos reales apenas carguen
 * el primer proyecto en el Studio, sin tocar código.
 */
export function SmartImage({
  image,
  label,
  ratio = 4 / 3,
  className,
  dark = false,
  sizes = "(min-width: 768px) 50vw, 100vw",
}: {
  image?: SanityImageSource | null;
  label: string;
  ratio?: number;
  className?: string;
  dark?: boolean;
  sizes?: string;
}) {
  const src = image ? urlFor(image)?.width(1200).fit("max").url() : null;

  if (!src) {
    return (
      <PlaceholderImage label={label} ratio={ratio} className={className} dark={dark} />
    );
  }

  return (
    <AspectRatio ratio={ratio} className={cn("overflow-hidden border border-line", className)}>
      <Image
        src={src}
        alt={label}
        fill
        sizes={sizes}
        className="object-cover"
      />
    </AspectRatio>
  );
}
