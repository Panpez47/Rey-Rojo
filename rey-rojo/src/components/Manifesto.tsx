"use client";
import Image from "next/image";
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
        <div className="manifesto-side">
          <div className="manifesto-seals">
            <Image src="/sellos/union-salseros-yahualica.png" alt="Unión de Salseros de Yahualica S. de P.R. de R.L." width={328} height={489} />
            <Image src="/sellos/do-chile-yahualica.png" alt="Chile Yahualica, Denominación de Origen, Asociación Local de Productores" width={302} height={258} />
          </div>
          <div className="vertical-mark">R / R</div>
        </div>
      </div>
    </section>
  );
}
