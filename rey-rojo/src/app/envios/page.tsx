import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Dato, Revisar } from "@/components/LegalPage";
import { NEGOCIO } from "@/lib/negocio";
import { SHIPPING_COST } from "@/lib/shop-server";

export const metadata: Metadata = { title: "Política de envíos | Rey Rojo" };

const costo = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(SHIPPING_COST);

export default function Envios() {
  return (
    <LegalPage title="Política de envíos">
      <h2>1. A dónde enviamos</h2>
      <p><Dato v={NEGOCIO.zonasEnvio} />.</p>

      <h2>2. Cuánto cuesta</h2>
      <p>
        El envío cuesta {costo} MXN por pedido. Este costo se muestra en tu carrito antes de pagar y ya va incluido en el
        total que pagas en Mercado Pago.
      </p>

      <h2>3. Pedidos de mayoreo</h2>
      <p>
        El costo fijo aplica a pedidos de hasta cierto número de piezas por producto. Si tu pedido pasa de ese número, el
        carrito te lo indica y cotizamos el envío contigo por{" "}
        <a href={NEGOCIO.whatsappMayoreo} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
      </p>

      <h2>4. Cuánto tarda</h2>
      <p>
        <Revisar>
          Preparamos tu pedido después de que se aprueba tu pago y te avisamos cuando sale. El tiempo de entrega depende
          de tu ubicación y de la paquetería; te compartimos la fecha estimada junto con tu número de guía.
        </Revisar>{" "}
        La paquetería puede tardar más en temporadas altas o en zonas de difícil acceso.
      </p>

      <h2>5. Paquetería y seguimiento</h2>
      <p>
        Enviamos con <Dato v={NEGOCIO.paqueteria} />. Cuando tu pedido salga te mandamos el número de guía por correo o
        WhatsApp para que puedas rastrearlo.
      </p>

      <h2>6. Datos de entrega</h2>
      <p>
        Revisa que tu domicilio esté completo y correcto antes de pagar. Si nos das un domicilio equivocado y el paquete
        regresa, te contactaremos para acordar un nuevo envío. Si necesitas corregir tu domicilio, escríbenos lo antes
        posible a <Dato v={NEGOCIO.correo} />.
      </p>

      <h2>7. Si el paquete llega dañado o no llega</h2>
      <p>
        Si tu paquete llega dañado o pasa el tiempo estimado y no lo has recibido, escríbenos. Revisamos con la
        paquetería y, si se perdió o se dañó, te enviamos el pedido de nuevo o te devolvemos tu dinero, como se explica
        en nuestra <Link href="/devoluciones">política de cancelaciones y devoluciones</Link>.
      </p>
    </LegalPage>
  );
}
