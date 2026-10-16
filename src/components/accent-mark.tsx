import Image from "next/image";
import { cn } from "@/lib/utils";

// Barrita del isotipo (Logo_Barrita.png), en su tamaño original 44×49.
export function AccentMark({ className }: { className?: string }) {
  return (
    <Image
      src="/img/barrita.png"
      alt=""
      aria-hidden
      width={44}
      height={49}
      className={cn("absolute", className)}
    />
  );
}
