import { defineField, defineType } from "sanity";

export const proyecto = defineType({
  name: "proyecto",
  title: "Proyecto",
  type: "document",
  fields: [
    defineField({
      name: "nombre",
      title: "Nombre del proyecto",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "nombre" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ubicacion",
      title: "Ubicación",
      type: "string",
      description: 'Ej. "Santa Fe, Argentina"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "anio",
      title: "Año",
      type: "number",
      validation: (Rule) => Rule.required().integer().min(1990).max(2100),
    }),
    defineField({
      name: "categoria",
      title: "Categoría",
      type: "string",
      options: {
        list: [
          { title: "Bancos", value: "bancos" },
          { title: "Concesionarias", value: "concesionarias" },
          { title: "Organismos públicos", value: "publico" },
          { title: "Institucional", value: "institucional" },
          { title: "Viviendas", value: "viviendas" },
        ],
      },
    }),
    defineField({
      name: "descripcion",
      title: "Descripción",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "imagenes",
      title: "Imágenes",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "destacado",
      title: "Destacado en portada",
      type: "boolean",
      description: 'Aparece en "Proyectos Destacados" de la home.',
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: "nombre", subtitle: "ubicacion", media: "imagenes.0" },
  },
});
