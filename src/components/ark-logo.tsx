import Image from "next/image";

// Logo oficial que pasó el cliente, con el fondo gris (#F7F7F7) del
// original convertido a transparente.
export function ArkLogo() {
  return (
    <Image
      src="/img/logo-grupo-ark.png"
      alt="Grupo Ark — Construcciones en seco"
      width={1463}
      height={744}
      priority
      className="h-14 w-auto md:h-16"
    />
  );
}
