"use client";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/contexts/LangContext";
import { t } from "@/lib/i18n";

export default function Manifesto() {
  const { lang } = useLang();
  const txt = t[lang].manifesto;
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="manifesto-band">
      <div className="container manifesto-grid">
        <p className="manifesto-big">
          {txt.big[0]}<br /><span>{txt.big[1]}</span>
        </p>
        <div className="manifesto-copy">
          <p>{txt.copy}</p>
          <button className="text-link" onClick={() => scrollTo("historia")}>
            {txt.link} <ArrowRight size={16} />
          </button>
        </div>
        <div className="vertical-mark">R / R</div>
      </div>
    </section>
  );
}
