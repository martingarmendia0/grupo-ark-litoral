import { defineField, defineType } from "sanity";
import { ImagesIcon } from "@sanity/icons/Images";

export const proyecto = defineType({
  name: "proyecto",
  title: "Proyecto",
  type: "document",
  icon: ImagesIcon,
  fields: [
    defineField({
      name: "nombre",
      title: "Nombre del proyecto",
      type: "string",
      description: 'Cómo se va a mostrar en la web. Ej. "Sucursal Banco Macro".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ubicacion",
      title: "Ubicación",
      type: "string",
      description: 'Ciudad y provincia. Ej. "Santa Fe, Argentina".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "anio",
      title: "Año de la obra",
      type: "number",
      validation: (Rule) => Rule.required().integer().min(1990).max(2100),
    }),
    defineField({
      name: "categoria",
      title: "Rubro",
      type: "string",
      description: "Para poder filtrar los proyectos por tipo en la web.",
      options: {
        layout: "radio",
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
      description: "Uno o dos párrafos contando de qué se trató la obra. No es obligatorio.",
    }),
    defineField({
      name: "imagenes",
      title: "Fotos",
      type: "array",
      description:
        "Subí las fotos de la obra arrastrándolas acá. La primera foto es la que se usa como portada del proyecto.",
      of: [{ type: "image", options: { hotspot: true } }],
      validation: (Rule) => Rule.required().min(1).error("Subí al menos una foto."),
    }),
    defineField({
      name: "destacado",
      title: "Mostrar en la portada",
      type: "boolean",
      description:
        'Si está activado, este proyecto aparece en "Proyectos Destacados" en la home del sitio.',
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: "nombre", subtitle: "ubicacion", media: "imagenes.0" },
  },
});
