import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemaTypes";

// Studio standalone (no embebido en la app Next) — corre y se despliega
// aparte con `npx sanity dev` / `npx sanity deploy` desde acá mismo
// (site/). Se sacó del route /studio de Next porque el Studio embebido
// via next-sanity todavía no es compatible con el build de Next 16
// (choca con cómo swr resuelve sus exports para React Server Components).
//
// projectId/dataset van hardcodeados (no son secretos — son públicos en
// la URL de la API) en vez de leerlos de src/sanity/env.ts: ese módulo lee
// process.env.NEXT_PUBLIC_*, una convención de Next.js que el build del
// Studio (Vite, vía sanity build/deploy) no interpola — quedaba vacío en
// producción ("Configuration must contain `projectId`").
const projectId = "jh6pj62q";
const dataset = "production";

export default defineConfig({
  name: "grupo-ark",
  title: "Grupo Ark",
  projectId,
  dataset,
  plugins: [structureTool(), visionTool({ defaultApiVersion: "2025-01-01" })],
  schema: { types: schemaTypes },
});
