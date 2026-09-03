import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Configuración del sitio",
  type: "document",
  fields: [
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      description: "Reemplaza el placeholder del header.",
    }),
    defineField({
      name: "email",
      title: "Email de contacto",
      type: "string",
    }),
    defineField({
      name: "telefonoFooter",
      title: "Teléfono (footer)",
      type: "string",
    }),
    defineField({
      name: "whatsapp",
      title: "Número de WhatsApp",
      type: "string",
      description: 'Solo dígitos con código de país, ej. "5493421234567".',
    }),
    defineField({
      name: "oficinas",
      title: "Oficinas",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "nombre", title: "Nombre", type: "string" },
            { name: "direccion", title: "Dirección", type: "string" },
            { name: "telefono", title: "Teléfono", type: "string" },
          ],
        },
      ],
    }),
    defineField({
      name: "comunicacionVisual",
      title: "Imágenes — Comunicación Visual",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      description: "Las 4 piezas de la sección Comunicación Visual de la home.",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Configuración del sitio" };
    },
  },
});
