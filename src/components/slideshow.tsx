"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { cn } from "@/lib/utils";

// Fundido automático entre fotos. Cada instancia arranca con un desfase
// para que las tarjetas de una misma grilla no cambien todas a la vez.
// Con "reducir movimiento" activado en el sistema, se queda en la primera.
export function Slideshow({
  images,
  alt,
  ratio = 4 / 3,
  interval = 4500,
  offset = 0,
  className,
  sizes = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
}: {
  images: string[];
  alt: string;
  ratio?: number;
  interval?: number;
  offset?: number;
  className?: string;
  sizes?: string;
}) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      timer = setInterval(() => setI((n) => (n + 1) % images.length), interval);
    }, offset);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [images.length, interval, offset]);

  return (
    <AspectRatio ratio={ratio} className={cn("relative overflow-hidden bg-line/40", className)}>
      {images.map((src, n) => (
        <Image
          key={src}
          src={src}
          alt={n === i ? alt : ""}
          aria-hidden={n !== i}
          fill
          sizes={sizes}
          className={cn(
            "object-cover transition-opacity duration-1000 motion-reduce:transition-none",
            n === i ? "opacity-100" : "opacity-0"
          )}
        />
      ))}
    </AspectRatio>
  );
}
