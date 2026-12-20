"use client";
import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useLang } from "@/contexts/LangContext";

export default function CartToast({ onOpen }: { onOpen: () => void }) {
  const { lastAdded, count } = useCart();
  const { lang } = useLang();
  const [visibleTick, setVisibleTick] = useState(0);
  const tick = lastAdded?.tick ?? 0;

  useEffect(() => {
    if (!tick) return;
    setVisibleTick(tick);
    const id = setTimeout(() => setVisibleTick(0), 4500);
    return () => clearTimeout(id);
  }, [tick]);

  const es = lang === "es";
  return (
    <>
      {visibleTick > 0 && lastAdded && (
        <div className="cart-toast" role="status" key={visibleTick}>
          <div className="cart-toast-text">
            <small>{es ? "Agregado al carrito" : "Added to cart"}</small>
            <span>{lastAdded.product.name}</span>
          </div>
          <button className="go" onClick={() => { setVisibleTick(0); onOpen(); }}>{es ? "Ver carrito" : "View cart"}</button>
          <button className="x" aria-label="Cerrar" onClick={() => setVisibleTick(0)}>×</button>
        </div>
      )}
      {count > 0 && visibleTick === 0 && (
        <button className="cart-fab" onClick={onOpen} aria-label={es ? "Ver carrito" : "View cart"}>
          <ShoppingBag size={18} /><span>{es ? "Tu selección" : "Your selection"}</span><b>{count}</b>
        </button>
      )}
    </>
  );
}
