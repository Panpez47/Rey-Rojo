import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { NEGOCIO, pendiente } from "@/lib/negocio";

export const LEGAL_LINKS = [
  { href: "/aviso-de-privacidad", label: "Aviso de privacidad" },
  { href: "/terminos-y-condiciones", label: "Términos y condiciones" },
  { href: "/devoluciones", label: "Cancelaciones y devoluciones" },
  { href: "/envios", label: "Política de envíos" },
];

// Muestra un dato del negocio; si aún no se completa, lo resalta para que se vea.
export function Dato({ v }: { v: string }) {
  return pendiente(v) ? <mark className="legal-pending">{v}</mark> : <>{v}</>;
}

export function Contacto() {
  return (
    <ul>
      <li>Responsable: <Dato v={NEGOCIO.titular} /> (marca {NEGOCIO.marca}), RFC <Dato v={NEGOCIO.rfc} /></li>
      <li>Domicilio: <Dato v={NEGOCIO.domicilio} /></li>
      <li>Correo: <Dato v={NEGOCIO.correo} /></li>
      <li>Teléfono: <Dato v={NEGOCIO.telefono} /></li>
      <li>WhatsApp: <a href={NEGOCIO.whatsapp} target="_blank" rel="noopener noreferrer">escríbenos aquí</a></li>
      <li>Horario de atención: <Dato v={NEGOCIO.horario} /></li>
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
