"use client";
import { createContext, useContext, useReducer, useEffect, useState, ReactNode } from "react";

export type CartProduct = {
  id: string; name: string; eyebrow: string; price: number; color: string; image?: string;
};
type CartItem = CartProduct & { quantity: number };
type CartState = Record<string, { product: CartProduct; quantity: number }>;
type CartAction = { type: "ADD"; product: CartProduct } | { type: "UPDATE"; id: string; delta: number } | { type: "CLEAR" };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const e = state[action.product.id];
      return { ...state, [action.product.id]: { product: action.product, quantity: (e?.quantity || 0) + 1 } };
    }
    case "UPDATE": {
      const next = Math.max(0, (state[action.id]?.quantity || 0) + action.delta);
      const copy = { ...state };
      if (next === 0) delete copy[action.id];
      else copy[action.id] = { ...copy[action.id], quantity: next };
      return copy;
    }
    case "CLEAR": return {};
    default: return state;
  }
}

const CartContext = createContext<{ items: CartItem[]; count: number; total: number; add: (p: CartProduct) => void; lastAdded: { product: CartProduct; tick: number } | null; update: (id: string, delta: number) => void; clear: () => void } | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {}, () => {
    if (typeof window === "undefined") return {};
    try { const s = localStorage.getItem("rr-cart"); return s ? JSON.parse(s) : {}; } catch { return {}; }
  });
  const [lastAdded, setLastAdded] = useState<{ product: CartProduct; tick: number } | null>(null);
  useEffect(() => { try { localStorage.setItem("rr-cart", JSON.stringify(state)); } catch {} }, [state]);
  const items: CartItem[] = Object.values(state).map(({ product, quantity }) => ({ ...product, quantity }));
  const count = items.reduce((s, i) => s + i.quantity, 0);
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
  return <CartContext.Provider value={{ items, count, total, lastAdded, add: (p) => { dispatch({ type: "ADD", product: p }); setLastAdded(prev => ({ product: p, tick: (prev?.tick || 0) + 1 })); }, update: (id, delta) => dispatch({ type: "UPDATE", id, delta }), clear: () => dispatch({ type: "CLEAR" }) }}>{children}</CartContext.Provider>;
}
export function useCart() { const ctx = useContext(CartContext); if (!ctx) throw new Error("useCart"); return ctx; }
