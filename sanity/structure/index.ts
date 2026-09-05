import type { StructureResolver } from "sanity/structure";
import { CogIcon } from "@sanity/icons/Cog";
import { ImagesIcon } from "@sanity/icons/Images";

// Solo dos cosas visibles: la lista de Proyectos y una única pantalla de
// Configuración del sitio (sin lista, sin poder crear una segunda por
// error, sin botón de "duplicar" ni "eliminar" — ver sanity.config.ts).
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Grupo Ark")
    .items([
      S.listItem()
        .title("Configuración del sitio")
        .icon(CogIcon)
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
            .title("Configuración del sitio")
        ),
      S.divider(),
      S.documentTypeListItem("proyecto").title("Proyectos").icon(ImagesIcon),
    ]);
