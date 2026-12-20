// Datos del negocio que usan las páginas legales, el pie de página y el carrito.
// Estos textos son una guía, no asesoría legal: conviene que un abogado los revise.
//
// Los textos generales (donde todavía no hay un dato exacto, o que son una propuesta)
// se muestran resaltados en el sitio con la clase "legal-review" para encontrarlos fácil
// en la revisión. Para quitar el resaltado de uno, sácalo de la lista REVISAR de abajo;
// para los párrafos completos, quita el <Revisar> que los envuelve en su página.

export const NEGOCIO = {
  marca: "Rey Rojo",
  // Persona física titular del negocio.
  titular: "Luz María García Vera",
  // Domicilio para recibir quejas y aclaraciones (LFPC art. 76 Bis, fr. III).
  domicilio: "Sebastián Allende 860, Col. Talpita, Guadalajara, Jalisco",
  correo: "reyrojochileyahualica@gmail.com",
  telefono: "33 1304 8009",
  horario: "de 11:00 a 18:00 h",
  whatsapp: "https://wa.me/523313048009",

  // Envíos
  // Costo fijo del envío por pedido, en pesos. Lo usan el carrito, el cobro y la política de envíos.
  costoEnvio: 199,
  // WhatsApp para cotizar pedidos de mayoreo (se abre con un mensaje ya escrito).
  whatsappMayoreo: "https://wa.me/523313048009?text=" + encodeURIComponent("Hola, quiero cotizar un pedido de mayoreo de Rey Rojo."),
  zonasEnvio:
    "Enviamos a domicilio dentro de la República Mexicana por paquetería. Si tu código postal no tiene cobertura, te contactamos para buscar otra opción o devolverte tu dinero",
  paqueteria: "una empresa de paquetería con servicio a domicilio",

  // Devoluciones
  // Días que tiene el cliente para avisar que el producto llegó dañado, incorrecto o caducado.
  diasReporteDanio: "5 días naturales",
  // Días en que se hace el reembolso una vez aprobado.
  diasReembolso: "10 días hábiles",
  // Días hábiles para responder quejas y aclaraciones.
  diasRespuesta: "3 días hábiles",

  // Cambia a true solo si van a usar el correo o el WhatsApp de los clientes para promociones.
  // Si lo cambian, también hay que agregar una casilla aparte para que el cliente lo acepte.
  usaDatosParaPromociones: false,

  // Fecha de la última actualización de los textos legales.
  actualizado: "20 de diciembre de 2026",
};

// Valores que se resaltan para la revisión.
const REVISAR = new Set<string>([
  NEGOCIO.zonasEnvio,
  NEGOCIO.paqueteria,
  NEGOCIO.diasReporteDanio,
  NEGOCIO.diasReembolso,
  NEGOCIO.diasRespuesta,
]);

export const porRevisar = (valor: string) => REVISAR.has(valor);
