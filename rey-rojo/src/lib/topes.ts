// Máximo de piezas por producto que se pueden comprar en línea con el envío de costo fijo.
// Si un pedido pasa de este número, el carrito pide cotizar el envío por WhatsApp (mayoreo)
// y el servidor no crea el cobro. La llave es el id del producto (el slug en Sanity).
//
// Los dos productos comentados al final todavía no están publicados: cuando se agreguen en
// Sanity, quita el comentario y cambia la llave por su slug.
export const TOPES: Record<string, number> = {
  "salsa-190": 24,   // Salsa picante de 190 ml
  "salsa-50": 50,    // Salsa picante de 50 ml
  "pulpa-240": 40,   // Dulce de pulpa de fruta 240 g
  "pulpa-90": 40,    // Dulce de pulpa de fruta 90 g
  "tostado-130": 8,  // Chile Yahualica Tostado y Martajado 130 g
  "polvo-75": 24,    // Chile en polvo estilo botanero 75 g
  "tostado-45": 24,  // Chile Yahualica Tostado 45 g (martajado 45 g)
  "seco-45": 10,     // Chile Yahualica Seco 45 g (bolsa de chile 45 g)
  // "SLUG-DE-LA-PULPA-65": 40,  // Dulce de pulpa de fruta 65 g, aún no publicado
  // "SLUG-DE-LA-BOLSA-100": 6,  // Bolsa de chile 100 g, aún no publicada
};

export const topeDe = (id: string): number | undefined => TOPES[id];

// Productos del pedido que pasan su tope.
export function excedeTope<T extends { id: string; quantity: number }>(items: T[]): T[] {
  return items.filter((i) => {
    const tope = topeDe(i.id);
    return tope !== undefined && i.quantity > tope;
  });
}
