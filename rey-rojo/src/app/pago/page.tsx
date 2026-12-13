"use client";
import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/contexts/CartContext";
import { useLang } from "@/contexts/LangContext";

const COPY = {
  exito:     { es: ["¡Pago recibido!", "Gracias por tu compra. Te contactaremos con los datos de tu envío."], en: ["Payment received!", "Thank you for your order. We'll contact you with your shipping details."] },
  pendiente: { es: ["Pago pendiente", "Tu pago se está procesando. Te avisaremos cuando se confirme."], en: ["Payment pending", "Your payment is being processed. We'll let you know once it's confirmed."] },
  fallido:   { es: ["No se pudo completar el pago", "No se hizo ningún cargo. Puedes intentarlo de nuevo desde tu carrito."], en: ["Payment failed", "You were not charged. You can try again from your cart."] },
} as const;

function Result() {
  const estado = (useSearchParams().get("estado") || "fallido") as keyof typeof COPY;
  const { clear } = useCart();
  const { lang } = useLang();
  const [h, p] = (COPY[estado] ?? COPY.fallido)[lang];

  useEffect(() => { if (estado === "exito" || estado === "pendiente") clear(); }, [estado]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <main className="site-shell" style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", padding: 24 }}>
      <div style={{ maxWidth: 480 }}>
        <h1 style={{ fontFamily: "'Bowlby One SC', sans-serif", fontSize: 32, marginBottom: 12 }}>{h}</h1>
        <p style={{ color: "var(--muted)", marginBottom: 28 }}>{p}</p>
        <a className="button button-red" href="/">{lang === "en" ? "Back to the store" : "Volver a la tienda"}</a>
      </div>
    </main>
  );
}

export default function PagoPage() {
  return <Suspense><Result /></Suspense>;
}
