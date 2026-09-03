import Link from "next/link";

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
      className="fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-transform hover:scale-105"
    >
      <svg
        viewBox="0 0 32 32"
        className="size-8"
        fill="none"
        aria-hidden="true"
      >
        <path
          fill="#fff"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M16 4C9.373 4 4 9.373 4 16c0 2.223.605 4.306 1.657 6.09L4 28l6.09-1.585A11.93 11.93 0 0016 28c6.627 0 12-5.373 12-12S22.627 4 16 4zm0 2c5.523 0 10 4.477 10 10s-4.477 10-10 10a9.94 9.94 0 01-5.09-1.4l-.365-.216-3.616.942.958-3.523-.238-.375A9.94 9.94 0 016 16C6 10.477 10.477 6 16 6z"
        />
        <path
          fill="#fff"
          d="M12.2 9.9c-.24-.53-.5-.54-.73-.55h-.62c-.22 0-.57.08-.86.4-.3.32-1.13 1.1-1.13 2.7s1.16 3.14 1.32 3.36c.16.21 2.24 3.59 5.53 4.89 2.74 1.08 3.29.87 3.89.81.6-.05 1.93-.79 2.2-1.55.27-.76.27-1.41.19-1.55-.08-.14-.3-.22-.62-.38-.32-.16-1.93-.95-2.23-1.06-.3-.11-.51-.16-.73.16-.22.32-.84 1.06-1.03 1.28-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.6-1.6-.96-.86-1.61-1.92-1.8-2.24-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.22.05-.41-.03-.57-.08-.16-.7-1.75-.99-2.4z"
        />
      </svg>
    </Link>
  );
}
