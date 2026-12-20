"use client";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import { useLang } from "@/contexts/LangContext";
import { t } from "@/lib/i18n";
import { NEGOCIO } from "@/lib/negocio";

const LEGAL_LINKS = [
  { href: "/aviso-de-privacidad", label: "Aviso de privacidad", en: "Privacy notice" },
  { href: "/terminos-y-condiciones", label: "Términos y condiciones", en: "Terms and conditions" },
  { href: "/devoluciones", label: "Cancelaciones y devoluciones", en: "Cancellations and returns" },
  { href: "/envios", label: "Envíos", en: "Shipping" },
];

export default function Footer() {
  const { lang } = useLang();
  const txt = t[lang].footer;
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const sections = ["productos", "historia", "por-que"];

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Image className="footer-logo" src="/logo-rey-rojo.png" alt="Rey Rojo" width={116} height={44} />
          <p>{txt.tagline.split("\n").map((line, i) => <span key={i}>{line}{i === 0 && <br />}</span>)}</p>
          <div style={{ display: "flex", gap: 14, marginTop: 18 }}>
            {[
              { href: txt.facebook, label: "Facebook", Icon: FaFacebookF },
              { href: txt.instagram, label: "Instagram", Icon: FaInstagram },
              { href: txt.tiktok, label: "TikTok", Icon: FaTiktok },
              { href: txt.whatsapp, label: "WhatsApp", Icon: FaWhatsapp },
            ].map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} style={{ color: "var(--muted)", display: "grid", placeItems: "center" }}>
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-links">
          <div>
            <strong>{txt.explora}</strong>
            {txt.links.map((label, i) => (
              <button key={label} onClick={() => scrollTo(sections[i])}>{label}</button>
            ))}
          </div>
          <div>
            <strong>{txt.contacto}</strong>
            <a href={txt.whatsapp} target="_blank" rel="noopener noreferrer" style={{ color: "var(--muted)", fontSize: 11, fontWeight: 500, textDecoration: "none" }}>
              {txt.contact[0]}
            </a>
            <button onClick={() => scrollTo("puntos-de-venta")}>{txt.contact[1]}</button>
          </div>
        </div>
        <div className="footer-legal">
          <nav aria-label="Legal">
            {LEGAL_LINKS.map(({ href, label, en }) => (
              <Link key={href} href={href}>{lang === "en" ? en : label}</Link>
            ))}
          </nav>
          <p>
            {[NEGOCIO.titular, NEGOCIO.domicilio, NEGOCIO.correo, `Tel. ${NEGOCIO.telefono}`, `${lang === "en" ? "Hours" : "Horario"} ${NEGOCIO.horario}`].map((v, i) => (
              <span key={i}>{i > 0 && " · "}{v}</span>
            ))}
          </p>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Rey Rojo</span>
          <span>{txt.copy}</span>
        </div>
      </div>
    </footer>
  );
}
