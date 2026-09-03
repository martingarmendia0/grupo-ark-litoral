// Hasta que exista un proyecto real de Sanity, estas variables quedan
// vacías a propósito — el sitio sigue funcionando con el contenido de
// fallback definido en cada página. Ver docs/sanity-setup.md.
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

export const isSanityConfigured = Boolean(projectId && dataset);
