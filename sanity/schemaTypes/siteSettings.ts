import { defineField, defineType } from "sanity";
import { CogIcon } from "@sanity/icons/Cog";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Configuración del sitio",
  type: "document",
  icon: CogIcon,
  fields: [
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      description: "Reemplaza el recuadro de 'Logo' del encabezado del sitio.",
    }),
    defineField({
      name: "email",
      title: "Email de contacto",
      type: "string",
      description: "El que se muestra al pie de la página.",
    }),
    defineField({
      name: "telefonoFooter",
      title: "Teléfono (pie de página)",
      type: "string",
    }),
    defineField({
      name: "whatsapp",
      title: "Número de WhatsApp",
      type: "string",
      description:
        'Solo números, con código de país y sin espacios ni signos. Ej. "5493421234567". Es el número al que lleva el botón verde flotante del sitio.',
    }),
    defineField({
      name: "oficinas",
      title: "Oficinas",
      type: "array",
      description: "Una entrada por cada oficina, en el orden en que quieras que aparezcan.",
      of: [
        {
          type: "object",
          fields: [
            { name: "nombre", title: "Nombre", type: "string" },
            { name: "direccion", title: "Dirección", type: "string" },
            { name: "telefono", title: "Teléfono", type: "string" },
          ],
          preview: {
            select: { title: "nombre", subtitle: "direccion" },
          },
        },
      ],
    }),
    defineField({
      name: "comunicacionVisual",
      title: "Fotos — Comunicación Visual",
      type: "array",
      description:
        "Las 4 imágenes de la sección 'Comunicación Visual' de la home (señalética, papelería, etc.).",
      of: [{ type: "image", options: { hotspot: true } }],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Configuración del sitio" };
    },
  },
});
