"use client";
import { Heart, Leaf, Sparkles } from "lucide-react";
import { useLang } from "@/contexts/LangContext";
import { t } from "@/lib/i18n";

const icons = [Leaf, Heart, Sparkles];

export default function Why() {
  const { lang } = useLang();
  const txt = t[lang].why;

  return (
    <section className="why-section" id="por-que">
      <div className="container">
        <div className="why-head">
          <div className="kicker light"><span className="kicker-line" />{txt.kicker}</div>
          <h2>{txt.h2[0]}<br /><em>{txt.h2[1]}</em></h2>
          <p>{txt.body}</p>
        </div>
        <div className="values-grid">
          {txt.values.map(({ title, body }, index) => {
            const Icon = icons[index];
            return (
              <div className="value-item" key={title}>
                <span className="value-number">0{index + 1}</span>
                <Icon size={28} strokeWidth={1.5} />
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
