import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemaTypes";
import { apiVersion, dataset, projectId } from "./src/sanity/env";

// Studio standalone (no embebido en la app Next) — corre y se despliega
// aparte con `npx sanity dev` / `npx sanity deploy` desde acá mismo
// (site/). Se sacó del route /studio de Next porque el Studio embebido
// via next-sanity todavía no es compatible con el build de Next 16
// (choca con cómo swr resuelve sus exports para React Server Components).
export default defineConfig({
  name: "grupo-ark",
  title: "Grupo Ark",
  projectId,
  dataset,
  plugins: [structureTool(), visionTool({ defaultApiVersion: apiVersion })],
  schema: { types: schemaTypes },
});
