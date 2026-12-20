import { defineField, defineType } from "sanity";

// Los pedidos los crea el sitio cuando Mercado Pago aprueba un pago (src/app/api/webhook-mp/route.ts).
// Solo el estado se edita a mano; lo demás queda de solo lectura para no alterar el registro.
export const pedido = defineType({
  name: "pedido",
  title: "Pedido",
  type: "document",
  fields: [
    defineField({
      name: "estado",
      title: "Estado",
      type: "string",
      options: {
        list: [
          { title: "Pagado", value: "pagado" },
          { title: "Enviado", value: "enviado" },
          { title: "Entregado", value: "entregado" },
          { title: "Reembolsado", value: "refunded" },
          { title: "Cancelado", value: "cancelled" },
          { title: "Contracargo", value: "charged_back" },
        ],
      },
    }),
    defineField({ name: "fecha", title: "Fecha", type: "datetime", readOnly: true }),
    defineField({ name: "total", title: "Total pagado (MXN)", type: "number", readOnly: true }),
    defineField({ name: "pagoId", title: "Número de pago de Mercado Pago", type: "string", readOnly: true }),
    defineField({ name: "referencia", title: "Referencia interna", type: "string", readOnly: true }),
    defineField({
      name: "cliente",
      title: "Cliente y envío",
      type: "object",
      readOnly: true,
      fields: [
        defineField({ name: "nombre", title: "Nombre", type: "string" }),
        defineField({ name: "email", title: "Correo", type: "string" }),
        defineField({ name: "telefono", title: "Teléfono", type: "string" }),
        defineField({ name: "calle", title: "Calle y número", type: "string" }),
        defineField({ name: "colonia", title: "Colonia", type: "string" }),
        defineField({ name: "cp", title: "Código postal", type: "string" }),
        defineField({ name: "ciudad", title: "Ciudad", type: "string" }),
        defineField({ name: "estado", title: "Estado", type: "string" }),
        defineField({ name: "referencias", title: "Referencias de entrega", type: "string" }),
      ],
    }),
    defineField({
      name: "productos",
      title: "Productos",
      type: "array",
      readOnly: true,
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "productoId", title: "Producto (slug)", type: "string" }),
            defineField({ name: "cantidad", title: "Cantidad", type: "number" }),
          ],
          preview: {
            select: { title: "productoId", cantidad: "cantidad" },
            prepare: ({ title, cantidad }) => ({ title, subtitle: `${cantidad} pzas` }),
          },
        },
      ],
    }),
    defineField({ name: "terminosAceptados", title: "Aceptó términos y aviso de privacidad", type: "datetime", readOnly: true }),
  ],
  orderings: [{ title: "Más recientes", name: "fechaDesc", by: [{ field: "fecha", direction: "desc" }] }],
  preview: {
    select: { nombre: "cliente.nombre", total: "total", estado: "estado", fecha: "fecha" },
    prepare: ({ nombre, total, estado, fecha }) => ({
      title: nombre || "Pedido",
      subtitle: [total != null ? `$${total}` : null, estado, fecha ? new Date(fecha).toLocaleDateString("es-MX") : null]
        .filter(Boolean)
        .join(" · "),
    }),
  },
});
