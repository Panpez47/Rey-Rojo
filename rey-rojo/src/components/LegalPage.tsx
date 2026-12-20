import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { NEGOCIO, porRevisar } from "@/lib/negocio";

export const LEGAL_LINKS = [
  { href: "/aviso-de-privacidad", label: "Aviso de privacidad" },
  { href: "/terminos-y-condiciones", label: "Términos y condiciones" },
  { href: "/devoluciones", label: "Cancelaciones y devoluciones" },
  { href: "/envios", label: "Política de envíos" },
];

// Muestra un dato del negocio; si es un texto general por revisar, lo resalta.
export function Dato({ v }: { v: string }) {
  return porRevisar(v) ? <mark className="legal-review">{v}</mark> : <>{v}</>;
}

// Resalta un texto general para encontrarlo fácil en la revisión.
export function Revisar({ children }: { children: ReactNode }) {
  return <mark className="legal-review">{children}</mark>;
}

export function Contacto() {
  return (
    <ul>
      <li>Responsable: {NEGOCIO.titular}, persona física, con la marca {NEGOCIO.marca}</li>
      <li>Domicilio: {NEGOCIO.domicilio}</li>
      <li>Correo: <a href={`mailto:${NEGOCIO.correo}`}>{NEGOCIO.correo}</a></li>
      <li>Teléfono: {NEGOCIO.telefono}</li>
      <li>WhatsApp: <a href={NEGOCIO.whatsapp} target="_blank" rel="noopener noreferrer">escríbenos aquí</a></li>
      <li>Horario de atención: {NEGOCIO.horario}</li>
    </ul>
  );
}

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <div className="container">
          <Link href="/" aria-label="Volver a la tienda">
            <Image src="/logo-rey-rojo.png" alt="Rey Rojo" width={116} height={44} />
          </Link>
          <Link href="/" className="text-link">← Volver a la tienda</Link>
        </div>
      </header>
      <article className="container legal-body">
        <h1>{title}</h1>
        <p className="legal-updated">Última actualización: {NEGOCIO.actualizado}</p>
        {children}
      </article>
      <footer className="container legal-footer">
        {LEGAL_LINKS.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
      </footer>
    </main>
  );
}
