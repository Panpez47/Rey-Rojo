"use client";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/contexts/LangContext";
import { t } from "@/lib/i18n";
import { PUNTOS_DE_VENTA } from "@/lib/puntos-de-venta";

export default function PointsOfSale() {
  const { lang } = useLang();
  const txt = t[lang].pos;
  // Two copies of the list make the loop seamless; the second copy is hidden from screen readers.
  const loop = [...PUNTOS_DE_VENTA, ...PUNTOS_DE_VENTA];

  return (
    <section className="section pos-section" id="puntos-de-venta">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="kicker"><span className="kicker-line" />{txt.kicker}</div>
            <h2>{txt.h2[0]}<br /><em>{txt.h2[1]}</em></h2>
          </div>
          <p>{txt.desc}</p>
        </div>
      </div>
      <div className="pos-marquee" aria-label={txt.kicker}>
        <ul className="pos-track">
          {loop.map((p, i) => {
            const duplicate = i >= PUNTOS_DE_VENTA.length;
            const title = [p.name, ...p.locations.map((l) => (l.branch ? `${l.branch}: ${l.address}` : l.address))].join("\n");
            return (
              <li className="pos-logo" key={`${p.id}-${i}`} title={title} aria-hidden={duplicate || undefined}>
                <Image src={p.logo} alt={duplicate ? "" : p.name} width={p.width} height={p.height} />
              </li>
            );
          })}
        </ul>
      </div>
      <div className="container">
        <div className="products-foot">
          <span>{txt.count.replace("{n}", String(PUNTOS_DE_VENTA.length))}</span>
          <a className="text-link" href={t[lang].footer.whatsapp} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
            {txt.foot} <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
