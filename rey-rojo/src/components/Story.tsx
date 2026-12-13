"use client";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/contexts/LangContext";
import { t } from "@/lib/i18n";

export default function Story() {
  const { lang } = useLang();
  const txt = t[lang].story;

  return (
    <section className="story-section" id="historia">
      <div className="story-photo" style={{ backgroundImage: "url('/rey-rojo-sierra-chiles.jpg')" }}>
        <video
          className="story-video"
          src="/story-sembradio-rey-rojo-4x5.mp4"
          poster="/rey-rojo-sierra-chiles.jpg"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="photo-overlay" />
        <div className="story-note">
          <span>{txt.note[0]}</span>
          <strong>{txt.note[1]}</strong>
          <small>{txt.note[2]}</small>
        </div>
      </div>
      <div className="story-copy">
        <div className="kicker"><span className="kicker-line" />{txt.kicker}</div>
        <h2>{txt.h2[0]}<br /><em>{txt.h2[1]}</em></h2>
        <p style={{ whiteSpace: "pre-line" }}>{txt.body}</p>
        <div className="story-stats">
          {txt.stats.map(([num, label]) => (
            <div key={label}>
              <strong>{num}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <button className="button button-red">
          {txt.cta} <ArrowRight size={17} />
        </button>
      </div>
    </section>
  );
}
