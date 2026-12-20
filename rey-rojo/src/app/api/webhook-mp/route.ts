import { NextResponse } from "next/server";
import { Customer, OrderItem, mutate } from "@/lib/shop-server";

// Mercado Pago avisa aquí cuando cambia un pago. No confiamos en el aviso:
// consultamos el pago directamente a Mercado Pago con nuestro token.
export async function POST(req: Request) {
  const token = process.env.MP_ACCESS_TOKEN;
  if (!token) return NextResponse.json({ error: "no config" }, { status: 500 });

  const url = new URL(req.url);
  let paymentId = url.searchParams.get("data.id") || url.searchParams.get("id");
  const topic = url.searchParams.get("type") || url.searchParams.get("topic");
  if (!paymentId) {
    try { const b = await req.json(); paymentId = b?.data?.id ? String(b.data.id) : null; } catch {}
  }
  if (!paymentId || (topic && topic !== "payment")) return NextResponse.json({ ok: true });

  const res = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}`, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) return NextResponse.json({ error: "payment lookup failed" }, { status: 502 });
  const payment = await res.json();
  // Si un pago ya registrado se reembolsa, se cancela o tiene contracargo, se actualiza el estado del pedido.
  if (["refunded", "charged_back", "cancelled"].includes(payment.status)) {
    const r = await mutate([{ patch: { query: `*[_id=="pedido-${String(payment.id).replace(/[^0-9]/g, "")}"]`, set: { estado: payment.status } } }]);
    if (!r.ok) return NextResponse.json({ error: "no se pudo actualizar" }, { status: 500 });
    return NextResponse.json({ ok: true });
  }
  if (payment.status !== "approved") return NextResponse.json({ ok: true });

  const meta = payment.metadata as { order_id?: string; items?: OrderItem[]; customer?: Customer; terminos_aceptados?: string } | undefined;
  if (!meta?.items || !meta.customer) return NextResponse.json({ ok: true });

  // Transacción atómica: crear el pedido (el _id es único por pago, así un aviso repetido
  // falla con conflicto y no descuenta el stock dos veces) + descontar stock.
  const mutations: unknown[] = [
    {
      create: {
        _id: `pedido-${payment.id}`,
        _type: "pedido",
        pagoId: String(payment.id),
        referencia: meta.order_id,
        total: payment.transaction_amount,
        estado: "pagado",
        cliente: meta.customer,
        productos: meta.items.map((i, n) => ({ _key: `i${n}`, productoId: i.id, cantidad: i.quantity })),
        fecha: new Date().toISOString(),
        // Cuándo aceptó el cliente los términos y el aviso de privacidad (constancia de la compra).
        terminosAceptados: meta.terminos_aceptados ?? null,
      },
    },
    ...meta.items.map((i) => ({
      patch: { query: `*[_type=="producto" && slug.current=="${i.id.replace(/"/g, "")}" && defined(stock)]`, dec: { stock: i.quantity } },
    })),
  ];

  const r = await mutate(mutations);
  if (!r.ok && r.status !== 409) {
    console.error("Sanity mutate error", r.status, r.body);
    return NextResponse.json({ error: "no se pudo registrar" }, { status: 500 }); // MP reintentará
  }
  return NextResponse.json({ ok: true });
}
