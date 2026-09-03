import Link from "next/link";
import { MessageCircle } from "lucide-react";

// Requisito confirmado con el cliente: botón fijo, siempre visible, en
// todas las páginas — resuelve el hallazgo crítico del diagnóstico (cero
// contacto directo pese a mostrar teléfonos como texto plano).
// TODO: confirmar número real de WhatsApp Business antes de publicar —
// por ahora usa el mismo placeholder que el resto del footer.
export function WhatsappButton() {
  return (
    <Link
      href="https://wa.me/543421234567"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hablar por WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-lg transition-transform hover:scale-105"
    >
      <MessageCircle className="size-6" fill="currentColor" />
    </Link>
  );
}
