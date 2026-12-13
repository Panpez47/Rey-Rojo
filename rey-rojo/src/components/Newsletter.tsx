"use client";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { useLang } from "@/contexts/LangContext";
import { t } from "@/lib/i18n";

export default function Newsletter() {
  const [submitted, setSubmitted] = useState(false);
  const { lang } = useLang();
  const txt = t[lang].newsletter;
  const ftxt = t[lang].footer;

  const handleWhatsApp = () => {
    window.open(ftxt.whatsapp, "_blank");
  };

  return (
    <section className="newsletter-section">
      <div className="container newsletter-inner">
        <div>
          <div className="kicker"><span className="kicker-line" />{txt.kicker}</div>
          <h2>{txt.h2[0]}<br /><em>{txt.h2[1]}</em></h2>
        </div>
        {submitted ? (
          <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.7 }}>{txt.thanks}</p>
        ) : (
          <div className="newsletter-form">
            <label>{txt.label}</label>
            <div style={{ marginTop: 16 }}>
              <button className="button button-red" onClick={handleWhatsApp} style={{ display: "inline-flex", gap: 12, alignItems: "center" }}>
                <FaWhatsapp size={18} />
                {txt.cta}
              </button>
            </div>
            <small style={{ display: "block", marginTop: 13, color: "var(--muted)", fontSize: 10 }}>{txt.fine}</small>
          </div>
        )}
      </div>
    </section>
  );
}
