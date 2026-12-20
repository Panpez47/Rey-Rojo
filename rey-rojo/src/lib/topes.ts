// Máximo de piezas por producto que se pueden comprar en línea con el envío de costo fijo.
// Si un pedido pasa de este número, el carrito pide cotizar el envío por WhatsApp (mayoreo)
// y el servidor no crea el cobro. La llave es el id del producto (el slug en Sanity).
//
// Los productos marcados "POR CONFIRMAR" no aparecen con ese nombre en el código del sitio:
// hay que revisar su slug en Sanity y agregarlo o corregirlo aquí.
export const TOPES: Record<string, number> = {
  "salsa-190": 24,   // Salsa picante de 190 ml
  "salsa-50": 50,    // Salsa picante de 50 ml
  "pulpa-240": 40,   // Dulce de pulpa de fruta 240 g
  "pulpa-90": 40,    // Dulce de pulpa de fruta 90 g
  "tostado-130": 8,  // Chile Yahualica Tostado y Martajado 130 g
  "polvo-75": 24,    // Chile en polvo estilo botanero 75 g
  "tostado-45": 24,  // Martajado 45 g (POR CONFIRMAR: en el sitio se llama "Chile Yahualica Tostado 45 g")
  "seco-45": 10,     // Bolsa de chile 45 g (POR CONFIRMAR: en el sitio se llama "Chile Yahualica Seco 45 g")
  // "POR-CONFIRMAR-pulpa-65": 40,  // Dulce de pulpa de fruta 65 g: slug desconocido
  // "POR-CONFIRMAR-bolsa-100": 6,  // Bolsa de chile 100 g: slug desconocido
};

export const topeDe = (id: string): number | undefined => TOPES[id];

// Productos del pedido que pasan su tope.
export function excedeTope<T extends { id: string; quantity: number }>(items: T[]): T[] {
  return items.filter((i) => {
    const tope = topeDe(i.id);
    return tope !== undefined && i.quantity > tope;
  });
}
