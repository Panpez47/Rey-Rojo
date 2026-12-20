export type Sucursal = {
  branch?: string;
  address: string;
};

export type PuntoDeVenta = {
  id: string;
  name: string;
  logo: string;
  width: number;
  height: number;
  locations: Sucursal[];
};

// Logos recortados de las publicaciones en la carpeta "Puntos de Venta".
export const PUNTOS_DE_VENTA: PuntoDeVenta[] = [
  { id: "aqui-mis-chiles", name: "Aquí mis chiles", logo: "/puntos-de-venta/aqui-mis-chiles.png", width: 400, height: 200,
    locations: [{ address: "Av. Naciones Unidas 5303, Jardines Universidad, 45110 Zapopan, Jal." }] },
  { id: "doroteo", name: "Lechón al Horno de Doroteo", logo: "/puntos-de-venta/doroteo.png", width: 457, height: 200,
    locations: [{ address: "Av. Manuel Acuña 3040, Prados Providencia, 44670 Guadalajara, Jal." }] },
  { id: "real-del-pueblito", name: "Real del Pueblito", logo: "/puntos-de-venta/real-del-pueblito.png", width: 271, height: 200,
    locations: [{ address: "Independencia 4733A, Sta. María del Pueblito, 45018 Zapopan, Jal." }] },
  { id: "castrostadas", name: "Castrostadas", logo: "/puntos-de-venta/castrostadas.png", width: 578, height: 200,
    locations: [{ address: "Calle Melchor Ocampo 200, 45100 Zapopan, Jal." }] },
  { id: "abarrotes-el-colibri", name: "Abarrotes El Colibrí", logo: "/puntos-de-venta/abarrotes-el-colibri.png", width: 760, height: 70,
    locations: [{ address: "Av. del Pinar 3005, Pinar de la Calma, 45080 Zapopan, Jal." }] },
  { id: "cafe-lodela", name: "Café Lodela", logo: "/puntos-de-venta/cafe-lodela.png", width: 760, height: 112,
    locations: [{ address: "Javier Mina 363, Centro, 45100 Zapopan, Jal." }] },
  { id: "hans-botanas", name: "Hans Botanas", logo: "/puntos-de-venta/hans-botanas.png", width: 760, height: 90,
    locations: [{ address: "Av. de la Mancha 312, Lomas de Zapopan, 45130 Zapopan, Jal." }] },
  { id: "almacen-de-barrio", name: "Almacén de Barrio", logo: "/puntos-de-venta/almacen-de-barrio.png", width: 760, height: 73,
    locations: [{ address: "Marina Mazatlán 594, Santa Margarita 1a Secc., 45140 Zapopan, Jal." }] },
  { id: "total-cell", name: "Total Cell", logo: "/puntos-de-venta/total-cell.png", width: 760, height: 125,
    locations: [
      { branch: "Plaza Urban Center", address: "Av. Adolfo López Mateos Sur 7000, La Rioja, 45645 Los Gavilanes, Jal. Kiosko K02-A" },
      { branch: "Plaza las Torres", address: "Av. 8 de Julio 1896, 8 de Julio, 44910 Guadalajara, Jal. Local J1" },
    ] },
];
