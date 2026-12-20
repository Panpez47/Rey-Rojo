import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Contacto, Dato } from "@/components/LegalPage";
import { NEGOCIO } from "@/lib/negocio";

export const metadata: Metadata = { title: "Términos y condiciones | Rey Rojo" };

export default function Terminos() {
  return (
    <LegalPage title="Términos y condiciones de compra">
      <p>
        Estos términos explican cómo funcionan las compras en la tienda en línea de {NEGOCIO.marca}. Al hacer un pedido
        confirmas que los leíste y los aceptas, junto con nuestro{" "}
        <Link href="/aviso-de-privacidad">aviso de privacidad</Link>.
      </p>

      <h2>1. Quién vende</h2>
      <p>Los productos de esta tienda los vende:</p>
      <Contacto />

      <h2>2. Productos</h2>
      <p>
        Vendemos alimentos elaborados con chile Yahualica, como salsas, chile seco y pulpa de fruta con chile. Las
        fotografías son ilustrativas. El contenido neto, los ingredientes, los alérgenos, el lote y la fecha de
        caducidad vienen en la etiqueta de cada producto. Si tienes alguna alergia o duda sobre un ingrediente,
        escríbenos antes de comprar.
      </p>
      <p>
        Todos los pedidos están sujetos a disponibilidad. Si después de pagar un producto ya no está disponible, te
        avisaremos y te devolveremos lo que pagaste por él.
      </p>

      <h2>3. Precios</h2>
      <p>
        Los precios están en pesos mexicanos e incluyen los impuestos que correspondan. El costo de envío se muestra
        por separado y el total a pagar aparece antes de que confirmes el pago. No hay cargos adicionales después.
      </p>

      <h2>4. Cómo se hace un pedido</h2>
      <ol>
        <li>Agregas productos al carrito y capturas tus datos de entrega.</li>
        <li>Aceptas estos términos y el aviso de privacidad.</li>
        <li>Pagas en la plataforma de Mercado Pago.</li>
        <li>Cuando Mercado Pago aprueba el pago, tu pedido queda confirmado y lo preparamos para envío.</li>
      </ol>
      <p>
        Si el pago queda pendiente o es rechazado, no se genera ningún pedido ni cargo. Guarda el comprobante que te
        envía Mercado Pago: el número de pago sirve como número de pedido para cualquier aclaración.
      </p>

      <h2>5. Formas de pago</h2>
      <p>
        Los pagos se procesan a través de Mercado Pago, con los medios que esa plataforma ofrezca (por ejemplo tarjeta
        de crédito, tarjeta de débito o efectivo en tiendas). {NEGOCIO.marca} no recibe ni guarda los datos de tu tarjeta.
      </p>

      <h2>6. Envíos</h2>
      <p>
        Las zonas, el costo y los tiempos de entrega están en nuestra{" "}
        <Link href="/envios">política de envíos</Link>.
      </p>

      <h2>7. Cancelaciones, devoluciones y productos dañados</h2>
      <p>
        Puedes cancelar tu compra en los casos y plazos que marca la ley. Si un producto llega dañado, incorrecto o
        caducado, te lo reponemos o te devolvemos tu dinero. Los detalles están en nuestra{" "}
        <Link href="/devoluciones">política de cancelaciones y devoluciones</Link>.
      </p>

      <h2>8. Facturación</h2>
      <p>
        Si necesitas factura (CFDI), escríbenos a <Dato v={NEGOCIO.correo} /> dentro del mismo mes de tu compra con tu
        número de pago, RFC, nombre o razón social, régimen fiscal, código postal fiscal y uso del CFDI. Las compras sin
        factura se incluyen en la factura global a público en general, como lo permite el SAT.
      </p>

      <h2>9. Atención y quejas</h2>
      <p>
        Para cualquier duda, aclaración o queja escríbenos a <Dato v={NEGOCIO.correo} />, llámanos al{" "}
        <Dato v={NEGOCIO.telefono} /> o escríbenos por WhatsApp. Te responderemos lo antes posible, en un máximo de{" "}
        <Dato v={NEGOCIO.diasRespuesta} />.
      </p>
      <p>
        También puedes acudir a la Procuraduría Federal del Consumidor (Profeco), que es la autoridad competente en
        la vía administrativa para resolver cualquier controversia.
      </p>

      <h2>10. Datos personales</h2>
      <p>
        Tratamos tus datos conforme a nuestro <Link href="/aviso-de-privacidad">aviso de privacidad</Link> y no los
        compartimos con terceros ajenos a tu compra sin tu autorización.
      </p>

      <h2>11. Cambios a estos términos</h2>
      <p>
        Podemos actualizar estos términos. La versión que aplica a tu compra es la publicada el día en que hiciste tu
        pedido. Estos términos se rigen por las leyes federales de los Estados Unidos Mexicanos.
      </p>
    </LegalPage>
  );
}
