import { defineField, defineType } from "sanity";

// Campos que el sitio lee (src/lib/sanity.ts y src/lib/shop-server.ts).
// Los textos bilingües son objetos { es, en }.
const bilingue = (name: string, title: string, rows?: number) =>
  defineField({
    name,
    title,
    type: "object",
    fields: [
      defineField({ name: "es", title: "Español", type: rows ? "text" : "string", ...(rows ? { rows } : {}) }),
      defineField({ name: "en", title: "Inglés", type: rows ? "text" : "string", ...(rows ? { rows } : {}) }),
    ],
  });

export const producto = defineType({
  name: "producto",
  title: "Producto",
  type: "document",
  fields: [
    defineField({ name: "nombre", title: "Nombre", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Identificador (slug)",
      type: "slug",
      description: "No lo cambies en productos ya publicados: el carrito, el cobro y los topes de mayoreo lo usan.",
      options: { source: "nombre", maxLength: 60 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "precio", title: "Precio (MXN, con impuestos)", type: "number", validation: (r) => r.required().min(0) }),
    defineField({ name: "orden", title: "Orden en la tienda", type: "number", description: "Los números más bajos salen primero." }),
    defineField({
      name: "disponible",
      title: "Disponible",
      type: "boolean",
      initialValue: true,
      description: "Apágalo para que no se pueda comprar.",
    }),
    defineField({
      name: "stock",
      title: "Inventario",
      type: "number",
      description: "Piezas disponibles. Se descuenta solo con cada pago aprobado. Déjalo vacío para no llevar inventario.",
      validation: (r) => r.min(0).integer(),
    }),
    defineField({ name: "imagen", title: "Imagen", type: "image", options: { hotspot: true } }),
    defineField({
      name: "color",
      title: "Color de la tarjeta",
      type: "string",
      options: {
        list: [
          { title: "Rojo", value: "red" },
          { title: "Naranja", value: "orange" },
          { title: "Amarillo", value: "yellow" },
          { title: "Negro", value: "ink" },
        ],
        layout: "radio",
      },
    }),
    defineField({ name: "picor", title: "Nivel de picor (1 a 4)", type: "number", validation: (r) => r.min(0).max(4).integer() }),
    bilingue("eyebrow", "Frase corta"),
    bilingue("badge", "Etiqueta (por ejemplo, Favorita)"),
    bilingue("descripcion", "Descripción", 3),
  ],
  orderings: [{ title: "Orden en la tienda", name: "ordenAsc", by: [{ field: "orden", direction: "asc" }] }],
  preview: {
    select: { title: "nombre", precio: "precio", stock: "stock", disponible: "disponible", media: "imagen" },
    prepare: ({ title, precio, stock, disponible, media }) => ({
      title,
      subtitle: [precio != null ? `$${precio}` : null, stock != null ? `${stock} pzas` : null, disponible === false ? "No disponible" : null]
        .filter(Boolean)
        .join(" · "),
      media,
    }),
  },
});
