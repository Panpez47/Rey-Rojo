"use client";
import { ArrowRight, Minus, Plus, ShoppingBag, Truck, X } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useLang } from "@/contexts/LangContext";
import { t } from "@/lib/i18n";
import { NEGOCIO } from "@/lib/negocio";
import { excedeTope, topeDe } from "@/lib/topes";
import { FaWhatsapp } from "react-icons/fa6";
import { useState } from "react";

function fmt(v: number) { return new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(v); }

export default function CartDrawer({ onClose }: { onClose: () => void }) {
  const { items, count, total, update } = useCart();
  const { lang } = useLang();
  const txt = t[lang].cart_drawer;
  const [step, setStep] = useState<"cart" | "form">("cart");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<Record<string, string>>({});
  const [acepto, setAcepto] = useState(false);
  const en = lang === "en";
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm(f => ({ ...f, [k]: e.target.value }));
  const fields: [string, string, string][] = [
    ["nombre", en ? "Full name" : "Nombre completo", "name"],
    ["email", en ? "Email" : "Correo", "email"],
    ["telefono", en ? "Phone" : "Teléfono", "tel"],
    ["calle", en ? "Street and number" : "Calle y número", "street-address"],
    ["colonia", en ? "Neighborhood" : "Colonia", "address-level3"],
    ["cp", en ? "Postal code" : "Código postal", "postal-code"],
    ["ciudad", en ? "City" : "Ciudad", "address-level2"],
    ["estado", en ? "State" : "Estado", "address-level1"],
    ["referencias", en ? "Delivery notes (optional)" : "Referencias de entrega (opcional)", "off"],
  ];
  const SHIPPING = NEGOCIO.costoEnvio;
  // Si algún producto pasa su tope de piezas, el pedido es de mayoreo y se cotiza por WhatsApp.
  const mayoreo = excedeTope(items);

  const avisoMayoreo = (
    <div className="wholesale-note" role={mayoreo.length ? "alert" : undefined}>
      {mayoreo.length > 0 && (
        <p className="wholesale-limit">
          {en
            ? <>For online orders we ship up to {mayoreo.map((i, n) => <span key={i.id}>{n > 0 && ", "}{topeDe(i.id)} of {i.name}</span>)}. For more pieces, let&apos;s quote shipping on WhatsApp.</>
            : <>En línea enviamos hasta {mayoreo.map((i, n) => <span key={i.id}>{n > 0 && ", "}{topeDe(i.id)} piezas de {i.name}</span>)}. Para más piezas cotizamos el envío por WhatsApp.</>}
        </p>
      )}
      <p>{en ? "For wholesale orders, please send us a WhatsApp to quote shipping." : "Si requieres pedidos de mayoreo por favor envíanos un WhatsApp para cotizar el envío."}</p>
      <a className={mayoreo.length ? "button button-red checkout-button" : "text-link"} href={NEGOCIO.whatsappMayoreo} target="_blank" rel="noopener noreferrer">
        <FaWhatsapp size={mayoreo.length ? 18 : 15} /> {en ? "Quote on WhatsApp" : "Cotizar por WhatsApp"}
      </a>
    </div>
  );

  async function pay(e: React.FormEvent) {
    e.preventDefault();
    if (mayoreo.length) return;
    setSending(true); setError("");
    try {
      const res = await fetch("/api/crear-pago", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: items.map(i => ({ id: i.id, quantity: i.quantity })), customer: form, aceptaTerminos: acepto }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "Error");
      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
      setSending(false);
    }
  }

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="cart-drawer" onClick={e => e.stopPropagation()}>
        <div className="drawer-head">
          <div>
            <span className="kicker"><span className="kicker-line" />{txt.kicker}</span>
            <h2>{count ? `${count} ${count === 1 ? txt.one : txt.many}` : lang === "es" ? "Tu carrito" : "Your cart"}</h2>
          </div>
          <button className="drawer-close" onClick={onClose}><X size={21} /></button>
        </div>
        {step === "form" ? (
          <form onSubmit={pay} style={{ display: "flex", flexDirection: "column", gap: 10, padding: "0 24px 24px", overflowY: "auto" }}>
            <button type="button" className="text-link" onClick={() => setStep("cart")} style={{ alignSelf: "flex-start" }}>← {en ? "Back to cart" : "Volver al carrito"}</button>
            {fields.map(([k, label, ac]) => (
              <input key={k} required={k !== "referencias"} type={k === "email" ? "email" : "text"} autoComplete={ac} placeholder={label} aria-label={label}
                value={form[k] || ""} onChange={set(k)}
                style={{ padding: "12px 14px", border: "1px solid var(--line)", font: "inherit", fontSize: 14 }} />
            ))}
            <p className="checkout-legal">
              {en
                ? <>{NEGOCIO.marca} uses your details only to process, ship and invoice your order. Read our <a href="/aviso-de-privacidad" target="_blank" rel="noopener noreferrer">privacy notice</a>. Being food, we can only take back unopened products, unless they arrive damaged. Need an invoice (CFDI)? Write to us after paying.</>
                : <>{NEGOCIO.marca} usa tus datos solo para procesar, enviar y facturar tu pedido. Consulta nuestro <a href="/aviso-de-privacidad" target="_blank" rel="noopener noreferrer">aviso de privacidad</a>. Por ser alimentos, solo recibimos devoluciones de productos cerrados, salvo que lleguen dañados. ¿Necesitas factura (CFDI)? Escríbenos después de pagar.</>}
            </p>
            <label className="checkout-accept">
              <input type="checkbox" required checked={acepto} onChange={e => setAcepto(e.target.checked)} />
              <span>
                {en
                  ? <>I have read and accept Rey Rojo&apos;s <a href="/terminos-y-condiciones" target="_blank" rel="noopener noreferrer">Terms and conditions</a>, <a href="/devoluciones" target="_blank" rel="noopener noreferrer">Returns policy</a> and <a href="/aviso-de-privacidad" target="_blank" rel="noopener noreferrer">Privacy notice</a>.</>
                  : <>He leído y acepto los <a href="/terminos-y-condiciones" target="_blank" rel="noopener noreferrer">Términos y condiciones</a>, la <a href="/devoluciones" target="_blank" rel="noopener noreferrer">Política de devoluciones</a> y el <a href="/aviso-de-privacidad" target="_blank" rel="noopener noreferrer">Aviso de privacidad</a> de Rey Rojo.</>}
              </span>
            </label>
            <div className="total-row"><span>{en ? "Subtotal" : "Subtotal"}</span><strong>{fmt(total)}</strong></div>
            <div className="total-row"><span>{en ? "Shipping" : "Envío"}</span><strong>{fmt(SHIPPING)}</strong></div>
            <div className="total-row"><span>{txt.total}</span><strong>{fmt(total + SHIPPING)}</strong></div>
            {error && <p role="alert" style={{ color: "var(--red)", fontSize: 13, margin: 0 }}>{error}</p>}
            {mayoreo.length ? avisoMayoreo : (
              <button className="button button-red checkout-button" type="submit" disabled={sending}>
                {sending ? (en ? "Redirecting…" : "Redirigiendo…") : (en ? "Pay with Mercado Pago" : "Pagar con Mercado Pago")} <ArrowRight size={17} />
              </button>
            )}
          </form>
        ) : (
          <>
            {items.length ? (
              <div className="drawer-items">
                {items.map(item => (
                  <div className="drawer-item" key={item.id}>
                    <div className="mini-product" style={item.image ? { backgroundImage: `url(${item.image})` } : { background: `var(--${item.color === "ink" ? "ink" : item.color})` }} />
                    <div className="drawer-item-info">
                      <strong>{item.name}</strong>
                      <span>{item.eyebrow}</span>
                      <b>{fmt(item.price * item.quantity)}</b>
                    </div>
                    <div className="quantity">
                      <button onClick={() => update(item.id, -1)}><Minus size={13} /></button>
                      <span>{item.quantity}</span>
                      <button onClick={() => update(item.id, 1)}><Plus size={13} /></button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-cart">
                <ShoppingBag size={32} />
                <p>{txt.empty}</p>
                <button className="text-link" onClick={() => { onClose(); document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" }); }}>{txt.see} <ArrowRight size={16} /></button>
              </div>
            )}
            <div className="drawer-bottom">
              <div className="total-row"><span>{txt.total}</span><strong>{fmt(total)}</strong></div>
              <p className="shipping-note"><Truck size={15} /> {en ? `Flat-rate shipping: ${fmt(SHIPPING)}` : `Envío fijo: ${fmt(SHIPPING)}`}</p>
              {!mayoreo.length && <button className="button button-red checkout-button" onClick={() => count && setStep("form")}>{txt.checkout} <ArrowRight size={17} /></button>}
              {count > 0 && avisoMayoreo}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
