"use client";
import { useLang } from "@/contexts/LangContext";
import { t } from "@/lib/i18n";
export default function Quote() {
  const { lang } = useLang();
  const txt = t[lang].quote;
  return (
    <section className="quote-section">
      <div className="quote-mark">✦</div>
      <blockquote>{txt.text}</blockquote>
      <div className="quote-signature">— {txt.author}</div>
    </section>
  );
}
