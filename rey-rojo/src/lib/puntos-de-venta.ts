export type PuntoDeVenta = {
  id: string;
  name: string;
  branch?: string;
  street: string;
  area: string;
  city: string;
  extra?: string;
};

export const PUNTOS_DE_VENTA: PuntoDeVenta[] = [
  { id: "aqui-mis-chiles", name: "Aquí mis chiles", street: "Av. Naciones Unidas 5303", area: "Jardines Universidad, 45110", city: "Zapopan, Jal." },
  { id: "doroteo", name: "Lechón al Horno de Doroteo", street: "Av. Manuel Acuña 3040", area: "Prados Providencia, 44670", city: "Guadalajara, Jal." },
  { id: "real-del-pueblito", name: "Real del Pueblito", street: "Independencia 4733A", area: "Sta. María del Pueblito, 45018", city: "Zapopan, Jal." },
  { id: "castrostadas", name: "Castrostadas", street: "Calle Melchor Ocampo 200", area: "45100", city: "Zapopan, Jal." },
  { id: "abarrotes-el-colibri", name: "Abarrotes El Colibrí", street: "Av. del Pinar 3005", area: "Pinar de la Calma, 45080", city: "Zapopan, Jal." },
  { id: "cafe-lodela", name: "Café Lodela", street: "Javier Mina 363", area: "Centro, 45100", city: "Zapopan, Jal." },
  { id: "hans-botanas", name: "Hans Botanas", street: "Av. de la Mancha 312", area: "Lomas de Zapopan, 45130", city: "Zapopan, Jal." },
  { id: "almacen-de-barrio", name: "Almacén de Barrio", street: "Marina Mazatlán 594", area: "Santa Margarita 1a Secc., 45140", city: "Zapopan, Jal." },
  { id: "total-cell-urban-center", name: "Total Cell", branch: "Plaza Urban Center", street: "Av. Adolfo López Mateos Sur 7000", area: "La Rioja, 45645", city: "Los Gavilanes, Jal.", extra: "Kiosko K02-A" },
  { id: "total-cell-las-torres", name: "Total Cell", branch: "Plaza las Torres", street: "Av. 8 de Julio 1896", area: "8 de Julio, 44910", city: "Guadalajara, Jal.", extra: "Local J1" },
];

export function mapsUrl(p: PuntoDeVenta) {
  const query = [p.name, p.branch, p.street, p.area, p.city].filter(Boolean).join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
