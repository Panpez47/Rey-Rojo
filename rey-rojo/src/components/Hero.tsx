"use client";
import Image from "next/image";
import { ArrowRight, ChevronDown, CircleCheck } from "lucide-react";
import { useLang } from "@/contexts/LangContext";
import { t } from "@/lib/i18n";

export default function Hero() {
  const { lang } = useLang();
  const txt = t[lang].hero;
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="hero" id="inicio">
      <div className="hero-copy">
        <div className="kicker light" style={{ fontSize: 11 }}>
          <span className="kicker-line" />{txt.kicker}
        </div>
        <div style={{ margin: "28px 0 22px" }}>
          <Image src="/logo-rey-rojo-borde-blanco.png" alt="Rey Rojo" width={320} height={120} priority style={{ width: "min(320px, 85%)", height: "auto" }} />
        </div>
        <p className="hero-lede">{txt.lede}</p>
        <div className="hero-actions">
          <button className="button button-yellow" onClick={() => scrollTo("productos")}>
            {txt.cta} <ArrowRight size={17} />
          </button>
          <button className="text-link light-link" onClick={() => scrollTo("historia")}>
            {txt.link} <ChevronDown size={16} />
          </button>
        </div>
        <div className="hero-proof" style={{ fontSize: 12 }}>
          <span><CircleCheck size={16} /> {txt.proof[0]}</span>
          <span><CircleCheck size={16} /> {txt.proof[1]}</span>
        </div>
      </div>
      <div className="hero-visual" style={{ backgroundImage: "url('/hero-chiles-manos-2560x1440.png')" }}>
        <div className="hero-visual-tint" />
        <div className="hero-caption">
          <span>{lang === "es" ? "El origen importa" : "Origin matters"}</span>
        </div>
      </div>
    </section>
  );
}
