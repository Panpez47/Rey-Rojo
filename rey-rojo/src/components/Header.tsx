"use client";
import { useState } from "react";
import Image from "next/image";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useLang } from "@/contexts/LangContext";
import { t } from "@/lib/i18n";

export default function Header({ onCartOpen }: { onCartOpen: () => void }) {
  const { count } = useCart();
  const { lang, toggle } = useLang();
  const txt = t[lang];
  const [mobileOpen, setMobileOpen] = useState(false);
  const sections = ["productos", "puntos-de-venta", "historia", "por-que"];
  const scrollTo = (id: string) => { setMobileOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <>
      <div className="announcement">
        <span>{txt.announcement[0]}</span><span className="announcement-dot" />
        <span>{txt.announcement[1]}</span><span className="announcement-dot" />
        <span>{txt.announcement[2]}</span>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <button className="mobile-menu" onClick={() => setMobileOpen(o => !o)}>{mobileOpen ? <X size={22} /> : <Menu size={22} />}</button>
          <button className="brand-lockup" onClick={() => scrollTo("inicio")}><Image src="/logo-rey-rojo.png" alt="Rey Rojo" width={126} height={48} priority /></button>
          <nav className={mobileOpen ? "main-nav mobile-visible" : "main-nav"}>
            {txt.nav.map((label, i) => <button key={label} onClick={() => scrollTo(sections[i])}>{label}</button>)}
          </nav>
          <button onClick={toggle} style={{ background: "none", border: "1px solid var(--line)", padding: "6px 12px", fontSize: 11, fontWeight: 700, letterSpacing: ".06em", cursor: "pointer", flexShrink: 0 }}>{lang === "es" ? "EN" : "ES"}</button>
          <button className="cart-button" onClick={onCartOpen}><ShoppingBag size={19} /><span>{txt.cart}</span><b>{count}</b></button>
        </div>
      </header>
    </>
  );
}
