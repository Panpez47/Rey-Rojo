import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { Contacto, Dato, Revisar } from "@/components/LegalPage";
import { NEGOCIO } from "@/lib/negocio";

export const metadata: Metadata = { title: "Aviso de privacidad | Rey Rojo" };

export default function AvisoDePrivacidad() {
  return (
    <LegalPage title="Aviso de privacidad">
      <p>
        Este aviso explica qué datos personales recabamos cuando compras en la tienda en línea de {NEGOCIO.marca},
        para qué los usamos y cómo puedes ejercer tus derechos, conforme a la Ley Federal de Protección de Datos
        Personales en Posesión de los Particulares.
      </p>

      <h2>1. Quién es responsable de tus datos</h2>
      <p>El responsable del tratamiento de tus datos personales es:</p>
      <Contacto />

      <h2>2. Qué datos recabamos</h2>
      <p>Para atender tu pedido te pedimos:</p>
      <ul>
        <li>Datos de identificación y contacto: nombre completo, correo electrónico y teléfono.</li>
        <li>Domicilio de entrega: calle y número, colonia, código postal, ciudad, estado y referencias.</li>
        <li>Datos de tu pedido: productos, cantidades, importe, fecha y número de pago.</li>
        <li>Si pides factura: RFC, nombre o razón social, régimen fiscal, código postal fiscal y uso del CFDI.</li>
      </ul>
      <p>
        No recabamos datos personales sensibles. Tampoco recibimos ni guardamos los datos de tu tarjeta o cuenta
        bancaria: el pago lo procesa directamente Mercado Pago en su propia plataforma.
      </p>

      <h2>3. Para qué usamos tus datos</h2>
      <p>Usamos tus datos para estas finalidades, que son necesarias para venderte nuestros productos:</p>
      <ul>
        <li>Registrar y procesar tu pedido y confirmar tu pago.</li>
        <li>Enviar tu pedido y darte seguimiento a la entrega.</li>
        <li>Emitir tu factura (CFDI) cuando la solicites.</li>
        <li>Atender dudas, aclaraciones, quejas, cancelaciones y devoluciones.</li>
        <li>Cumplir obligaciones fiscales y legales y atender requerimientos de autoridades.</li>
      </ul>
      {NEGOCIO.usaDatosParaPromociones ? (
        <p>
          Si nos das tu autorización al comprar, también usaremos tu correo y teléfono para enviarte promociones y
          novedades de {NEGOCIO.marca}. Esta finalidad no es necesaria para tu compra: puedes negarte o pedirnos en
          cualquier momento que dejemos de enviártelas escribiendo a <Dato v={NEGOCIO.correo} />.
        </p>
      ) : (
        <p><Revisar>No usamos tus datos para enviarte publicidad ni los vendemos a nadie.</Revisar></p>
      )}

      <h2>4. Con quién compartimos tus datos</h2>
      <p>Solo compartimos tus datos con quienes nos ayudan a completar tu compra, y únicamente para eso:</p>
      <ul>
        <li>Mercado Pago, para procesar tu pago.</li>
        <li>La empresa de paquetería que lleva tu pedido, para entregarlo.</li>
        <li>Sanity, el servicio donde guardamos de forma segura el registro de pedidos.</li>
        <li>Las autoridades competentes, cuando una ley nos obligue a hacerlo.</li>
      </ul>
      <p>
        Estos proveedores tratan tus datos por cuenta nuestra y para los fines de este aviso. Fuera de estos casos no
        transferimos tus datos a terceros sin tu consentimiento.
      </p>

      <h2>5. Cómo proteger tus datos y limitar su uso</h2>
      <p>
        El sitio usa conexión segura (https) y solo las personas que atienden pedidos tienen acceso a tus datos. Si
        quieres limitar el uso o la divulgación de tus datos, escríbenos a <Dato v={NEGOCIO.correo} />.
      </p>

      <h2>6. Tus derechos ARCO</h2>
      <p>
        Tienes derecho a conocer qué datos tenemos de ti (Acceso), a corregirlos (Rectificación), a pedir que los
        eliminemos (Cancelación) y a oponerte a su uso para fines específicos (Oposición). También puedes revocar tu
        consentimiento, salvo cuando necesitemos conservar los datos por una obligación legal.
      </p>
      <p>Para hacerlo, envía un correo a <Dato v={NEGOCIO.correo} /> con:</p>
      <ul>
        <li>Tu nombre y el medio por el que quieres recibir la respuesta.</li>
        <li>Un documento que acredite tu identidad o, en su caso, la de tu representante.</li>
        <li>Qué derecho quieres ejercer y sobre qué datos.</li>
        <li>Cualquier dato que nos ayude a encontrar tu información, como tu número de pedido.</li>
      </ul>
      <p>
        Te responderemos en un máximo de 20 días y, si procede, haremos el cambio dentro de los 15 días siguientes.
        Este trámite es gratuito; solo podríamos cobrar costos de envío o de copias si los pides.
      </p>

      <h2>7. Cookies y tecnologías similares</h2>
      <p>
        Este sitio no usa cookies de publicidad ni herramientas de rastreo. Guardamos tu carrito en la memoria de tu
        navegador para que no lo pierdas al recargar la página. Las tipografías se cargan desde Google Fonts, por lo que
        Google recibe la dirección IP de tu dispositivo. Al pagar, Mercado Pago puede usar sus propias cookies, según su
        aviso de privacidad.
      </p>

      <h2>8. Cuánto tiempo guardamos tus datos</h2>
      <p>
        Conservamos tus datos mientras sea necesario para atender tu pedido y durante los plazos que exigen las leyes
        fiscales y mercantiles. Después los eliminamos o los dejamos de forma que no te identifiquen.
      </p>

      <h2>9. Cambios a este aviso</h2>
      <p>
        Si cambiamos este aviso, publicaremos la nueva versión en esta página con su fecha de actualización. Si el cambio
        afecta finalidades que requieren tu consentimiento, te lo pediremos de nuevo.
      </p>

      <h2>10. Autoridad</h2>
      <p>
        Si consideras que no atendimos correctamente tus derechos, puedes acudir a la Secretaría Anticorrupción y Buen
        Gobierno, autoridad encargada de vigilar la protección de datos personales. Consulta también
        nuestros <Link href="/terminos-y-condiciones">términos y condiciones</Link>.
      </p>
    </LegalPage>
  );
}
