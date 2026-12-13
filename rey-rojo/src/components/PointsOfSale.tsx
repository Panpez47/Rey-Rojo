"use client";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useLang } from "@/contexts/LangContext";
import { t } from "@/lib/i18n";
import { PUNTOS_DE_VENTA, mapsUrl } from "@/lib/puntos-de-venta";

export default function PointsOfSale() {
  const { lang } = useLang();
  const txt = t[lang].pos;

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
        <div className="pos-grid">
          {PUNTOS_DE_VENTA.map((p, index) => (
            <article className="pos-card" key={p.id}>
              <span className="pos-index">{String(index + 1).padStart(2, "0")}</span>
              <h3>{p.name}</h3>
              {p.branch && <span className="pos-branch">{p.branch}</span>}
              <div className="pos-address">
                <MapPin size={16} strokeWidth={2} />
                <p>
                  <strong>{p.street}</strong><br />
                  {p.area}<br />
                  {p.city}
                  {p.extra && <><br />{p.extra}</>}
                </p>
              </div>
              <a className="text-link pos-map" href={mapsUrl(p)} target="_blank" rel="noopener noreferrer">
                {txt.map} <ArrowUpRight size={15} />
              </a>
            </article>
          ))}
        </div>
        <div className="products-foot">
          <a className="text-link" href={t[lang].footer.whatsapp} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
            {txt.foot} <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
