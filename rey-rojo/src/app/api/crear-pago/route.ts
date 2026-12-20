import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { Customer, OrderItem, SHIPPING_COST, getProducts, siteUrl } from "@/lib/shop-server";
import { excedeTope } from "@/lib/topes";

const REQUIRED: (keyof Customer)[] = ["nombre", "email", "telefono", "calle", "colonia", "cp", "ciudad", "estado"];

export async function POST(req: Request) {
  const token = process.env.MP_ACCESS_TOKEN;
  if (!token) return NextResponse.json({ error: "Pagos no configurados" }, { status: 500 });

  let body: { items?: OrderItem[]; customer?: Customer; aceptaTerminos?: boolean };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 }); }
  const { items, customer, aceptaTerminos } = body;

  if (aceptaTerminos !== true) return NextResponse.json({ error: "Acepta los términos y el aviso de privacidad para continuar" }, { status: 400 });
  if (!Array.isArray(items) || !items.length || items.length > 30) return NextResponse.json({ error: "Carrito vacío" }, { status: 400 });
  if (!customer || REQUIRED.some((k) => !String(customer[k] ?? "").trim())) return NextResponse.json({ error: "Faltan datos de envío" }, { status: 400 });
  if (!/^\S+@\S+\.\S+$/.test(customer.email)) return NextResponse.json({ error: "Correo inválido" }, { status: 400 });

  const clean = items.map((i) => ({ id: String(i.id), quantity: Math.floor(Number(i.quantity)) }));
  if (clean.some((i) => !(i.quantity >= 1 && i.quantity <= 99))) return NextResponse.json({ error: "Cantidad inválida" }, { status: 400 });
  // Pedidos de mayoreo: pasan el tope de piezas de algún producto y el envío se cotiza por WhatsApp.
  if (excedeTope(clean).length) return NextResponse.json({ error: "Para pedidos de mayoreo escríbenos por WhatsApp para cotizar el envío" }, { status: 400 });

  // Precios y disponibilidad siempre desde Sanity, nunca desde el navegador.
  const products = await getProducts(clean.map((i) => i.id));
  const mpItems = [];
  for (const it of clean) {
    const p = products.find((x) => x.id === it.id);
    if (!p) return NextResponse.json({ error: `Producto no encontrado: ${it.id}` }, { status: 400 });
    if (!p.disponible || (p.stock !== null && p.stock < it.quantity))
      return NextResponse.json({ error: `"${p.nombre}" no tiene stock suficiente` }, { status: 409 });
    mpItems.push({ id: p.id, title: p.nombre, quantity: it.quantity, unit_price: p.precio, currency_id: "MXN" });
  }
  mpItems.push({ id: "envio", title: "Envío", quantity: 1, unit_price: SHIPPING_COST, currency_id: "MXN" });

  const base = siteUrl(req);
  const isLocal = base.includes("localhost");
  const orderId = randomUUID();

  const res = await fetch("https://api.mercadopago.com/checkout/preferences", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      items: mpItems,
      payer: { name: customer.nombre, email: customer.email, phone: { number: customer.telefono } },
      external_reference: orderId,
      statement_descriptor: "REY ROJO",
      metadata: { order_id: orderId, items: clean, customer, terminos_aceptados: new Date().toISOString() },
      back_urls: { success: `${base}/pago?estado=exito`, pending: `${base}/pago?estado=pendiente`, failure: `${base}/pago?estado=fallido` },
      ...(isLocal ? {} : { auto_return: "approved", notification_url: `${base}/api/webhook-mp` }),
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    console.error("MP preference error", data);
    return NextResponse.json({ error: "No se pudo crear el pago" }, { status: 502 });
  }
  return NextResponse.json({ url: token.startsWith("TEST-") ? data.sandbox_init_point ?? data.init_point : data.init_point });
}
