"use client";

import type { FormEvent } from "react";
import { WHATSAPP } from "@/content/site-content";

const label = "font-mono text-[11px] tracking-[0.05em] text-ink-soft uppercase";
const field = "border border-line bg-paper px-3 py-2.5 text-sm";

// Sin servidor: arma el mensaje con lo que completó la persona y abre
// WhatsApp con ese texto listo para enviar al número de Ark.
export function ContactoForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const texto = [
      "Hola, les escribo desde la web de Grupo Ark.",
      "",
      `Nombre: ${v("nombre")}`,
      v("telefono") ? `Teléfono: +54 ${v("telefono")}` : null,
      "",
      v("mensaje"),
    ]
      .filter((l) => l !== null)
      .join("\n");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="nombre" className={label}>
          Nombre y empresa
        </label>
        <input id="nombre" name="nombre" type="text" required className={field} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="telefono" className={label}>
          Teléfono
        </label>
        <div className="flex">
          <span className="flex items-center border border-r-0 border-line px-3 font-mono text-sm text-ink-soft">
            +54
          </span>
          <input id="telefono" name="telefono" type="tel" className={`w-full ${field}`} />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="mensaje" className={label}>
          Contanos tu proyecto
        </label>
        <textarea id="mensaje" name="mensaje" rows={5} required className={field} />
      </div>
      <button
        type="submit"
        className="mt-2 bg-ink px-6 py-3 text-center font-mono text-xs tracking-[0.1em] text-paper uppercase"
      >
        Enviar por WhatsApp
      </button>
      <p className="text-xs text-ink-soft">
        Se abre WhatsApp con tu consulta lista para enviar.
      </p>
    </form>
  );
}
