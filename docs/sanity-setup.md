# Sanity — estado actual

Proyecto reclamado (cuenta de GitHub) y Studio publicado. Nada pendiente
de este lado.

- **Studio (editar contenido):** https://grupo-ark-litoral.sanity.studio/
  — login con la misma cuenta de GitHub con la que se reclamó el proyecto.
- **Project ID:** `jh6pj62q` · **Dataset:** `production`
- El sitio (`site/`) lee de este proyecto vía `NEXT_PUBLIC_SANITY_*` en
  `.env.local` (no se commitea).

## Por qué el Studio no vive en `/studio` del sitio

Se probó embeberlo como ruta de la app Next (`next-sanity`'s `NextStudio`)
pero rompía `next build`: la versión actual de Sanity Studio no es
compatible todavía con cómo Next.js 16 resuelve `swr` para Server
Components. Se optó por un Studio standalone (`npx sanity deploy`, desde
`site/`) en vez de parchear algo que iba a volver a romperse en la próxima
actualización de cualquiera de los dos paquetes. Es además la estructura
que la propia guía de Sanity recomienda por default.

Para volver a desplegar el Studio después de cambiar el schema:

```bash
cd site
npx sanity@latest login   # si la sesión expiró
npx sanity@latest deploy
```

## Contenido de prueba cargado

Dos proyectos sembrados por CLI para probar el circuito (`proyecto-seed-1`,
`proyecto-seed-2`) — hoy aparecen en "Proyectos Destacados" de la home.
Reemplazarlos o borrarlos desde el Studio cuando carguen los reales.

## Deploy del sitio (Vercel)

Cargar en Vercel las mismas variables `NEXT_PUBLIC_SANITY_*` de
`.env.local` en Project Settings → Environment Variables antes del primer
deploy.
