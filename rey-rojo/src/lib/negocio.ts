// Datos del negocio que usan las páginas legales, el pie de página y el carrito.
// Todo lo que empieza con "[POR COMPLETAR" hay que llenarlo antes de abrir la tienda:
// mientras siga así, el sitio lo muestra resaltado en amarillo para que no se pase.
// Estos textos son una guía, no asesoría legal: conviene que un abogado los revise.

export const POR_COMPLETAR = "[POR COMPLETAR";
export const pendiente = (valor: string) => valor.startsWith(POR_COMPLETAR);

export const NEGOCIO = {
  marca: "Rey Rojo",
  // Nombre de la persona física o razón social de la empresa que vende.
  titular: "[POR COMPLETAR: nombre o razón social]",
  rfc: "[POR COMPLETAR: RFC]",
  // Domicilio físico para recibir quejas y aclaraciones (LFPC art. 76 Bis, fr. III).
  domicilio: "[POR COMPLETAR: calle, número, colonia, código postal, ciudad y estado]",
  correo: "[POR COMPLETAR: correo de atención]",
  telefono: "[POR COMPLETAR: teléfono de atención]",
  horario: "[POR COMPLETAR: horario de atención]",
  whatsapp: "https://wa.me/523313048009",

  // Envíos
  // Costo fijo del envío por pedido, en pesos. Lo usan el carrito, el cobro y la política de envíos.
  costoEnvio: 199,
  // WhatsApp para cotizar pedidos de mayoreo (se abre con un mensaje ya escrito).
  whatsappMayoreo: "https://wa.me/523313048009?text=" + encodeURIComponent("Hola, quiero cotizar un pedido de mayoreo de Rey Rojo."),
  zonasEnvio: "[POR COMPLETAR: zonas a las que se envía, por ejemplo toda la República Mexicana]",
  paqueteria: "[POR COMPLETAR: paquetería que se usa]",
  tiempoPreparacion: "[POR COMPLETAR: días hábiles para preparar el pedido]",
  tiempoEntrega: "[POR COMPLETAR: días hábiles que tarda en llegar]",

  // Devoluciones
  // ¿Quién paga el envío de regreso cuando el cliente cancela sin que haya un defecto?
  envioDeRegreso: "[POR COMPLETAR: quién paga el envío de regreso cuando la cancelación no es por un defecto]",
  // Días que tiene el cliente para avisar que el producto llegó dañado, incorrecto o caducado.
  diasReporteDanio: "5 días naturales",
  // Días en que se hace el reembolso una vez aprobado.
  diasReembolso: "10 días hábiles",

  // Cambia a true solo si van a usar el correo o el WhatsApp de los clientes para promociones.
  // Si lo cambian, también hay que agregar una casilla aparte para que el cliente lo acepte.
  usaDatosParaPromociones: false,

  // Fecha de la última actualización de los textos legales.
  actualizado: "20 de diciembre de 2026",
};
