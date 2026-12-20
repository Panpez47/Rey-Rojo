import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Dato, Revisar } from "@/components/LegalPage";
import { NEGOCIO } from "@/lib/negocio";

export const metadata: Metadata = { title: "Cancelaciones y devoluciones | Rey Rojo" };

export default function Devoluciones() {
  return (
    <LegalPage title="Cancelaciones y devoluciones">
      <p>
        Queremos que tu Rey Rojo llegue perfecto. Si algo no sale bien, aquí te explicamos qué puedes hacer y cómo te
        devolvemos tu dinero.
      </p>

      <h2>1. Cancelar antes del envío</h2>
      <p>
        <Revisar>
          Si tu pedido todavía no sale a paquetería, escríbenos lo antes posible a {NEGOCIO.correo} o por WhatsApp con tu
          número de pago y revisamos si aún se puede cancelar. Si se cancela, te devolvemos el total, incluido el envío.
        </Revisar>
      </p>

      <h2>2. Cancelar después de recibir tu pedido</h2>
      <p>
        Conforme al artículo 56 de la Ley Federal de Protección al Consumidor, tienes 5 días hábiles a partir de que
        recibes tu pedido para cancelar la compra sin dar explicaciones. Para que podamos recibir el producto de vuelta,
        debe estar cerrado, sin abrir y en su empaque original.
      </p>
      <p>
        Por tratarse de alimentos, no podemos recibir productos abiertos o con el sello roto, salvo que tengan un defecto
        (ver el punto 3). Esta condición también aparece en tu carrito antes de pagar.
      </p>
      <p>
        <Revisar>Te indicaremos cómo enviarnos el producto de regreso y quién cubre ese envío según el caso.</Revisar>
      </p>

      <h2>3. Producto dañado, incorrecto o caducado</h2>
      <p>
        Si tu pedido llega dañado, con un producto distinto al que pediste, incompleto o caducado, avísanos dentro de
        los <Dato v={NEGOCIO.diasReporteDanio} /> siguientes a la entrega con fotos del paquete y del producto. Tú eliges si
        prefieres que te enviemos el producto de nuevo sin costo o que te devolvamos tu dinero, incluido el envío.
      </p>

      <h2>4. Cómo pedir una cancelación o devolución</h2>
      <ol>
        <li>Escríbenos a <Dato v={NEGOCIO.correo} /> o por WhatsApp con tu nombre y número de pago.</li>
        <li>Dinos qué productos quieres cancelar o devolver y por qué, con fotos si están dañados.</li>
        <li>Te respondemos con las instrucciones y, si hace falta, cómo enviarnos el producto.</li>
      </ol>

      <h2>5. Reembolsos</h2>
      <p>
        Una vez aprobada la cancelación o recibido el producto de vuelta, hacemos el reembolso dentro de los{" "}
        <Dato v={NEGOCIO.diasReembolso} /> siguientes, al mismo medio con el que pagaste a través de Mercado Pago. El tiempo en que
        se refleja en tu estado de cuenta depende de tu banco.
      </p>

      <h2>6. ¿Dudas?</h2>
      <p>
        Escríbenos a <Dato v={NEGOCIO.correo} /> o llámanos al <Dato v={NEGOCIO.telefono} />. Consulta también nuestros{" "}
        <Link href="/terminos-y-condiciones">términos y condiciones</Link>. Si no quedas conforme, puedes acudir a la
        Profeco.
      </p>
    </LegalPage>
  );
}
