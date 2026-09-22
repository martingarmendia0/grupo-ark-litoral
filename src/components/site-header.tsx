"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import type { SanityImageSource } from "@sanity/image-url";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { urlFor } from "@/sanity/image";
import { SECCIONES } from "@/content/site-content";

// Slot vacío a propósito hasta que carguen el logo real en Sanity
// (siteSettings.logo, vía /studio) — nunca simulamos un logo inventado.
function Logo({ logo }: { logo?: SanityImageSource | null }) {
  const src = logo ? urlFor(logo)?.height(72).fit("max").url() : null;

  return (
    <Link href="/" className="flex shrink-0 items-center">
      {src ? (
        <Image src={src} alt="Grupo Ark" width={112} height={36} className="h-9 w-auto" />
      ) : (
        <span className="flex h-9 w-28 items-center justify-center border border-dashed border-line font-mono text-[10px] tracking-[0.1em] text-ink-soft uppercase">
          Logo
        </span>
      )}
    </Link>
  );
}

export function SiteHeader({ logo }: { logo?: SanityImageSource | null }) {
  // Sitio de una sola página — el nav son anclas a secciones, no rutas.
  // El menú mobile hay que cerrarlo a mano al hacer click (antes se
  // cerraba solo porque cada link navegaba a otra página).
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-10">
        <Logo logo={logo} />

        <nav className="hidden items-center gap-5 font-mono text-[10px] tracking-[0.06em] uppercase xl:flex">
          {SECCIONES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-ink-soft transition-colors hover:text-ink"
            >
              {s.label}
            </a>
          ))}
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="xl:hidden"
              aria-label="Abrir menú"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-paper">
            <SheetHeader>
              <SheetTitle className="font-heading">Grupo Ark</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-4">
              {SECCIONES.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-4 font-mono text-sm tracking-[0.08em] uppercase text-ink"
                >
                  {s.label}
                </a>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
