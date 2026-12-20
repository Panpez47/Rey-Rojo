import { SANITY_DATASET, SANITY_PROJECT_ID } from "@/lib/sanity";
import { NEGOCIO } from "@/lib/negocio";

export const SHIPPING_COST = NEGOCIO.costoEnvio;
const API = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2024-01-01/data`;

export type OrderItem = { id: string; quantity: number };
export type Customer = {
  nombre: string; email: string; telefono: string;
  calle: string; colonia: string; cp: string; ciudad: string; estado: string; referencias?: string;
};
export type DbProduct = { id: string; nombre: string; precio: number; disponible: boolean; stock: number | null };

// Dirección pública del sitio. Si SITE_URL no está configurada, usa la dirección con la que llegó la
// solicitud, para que en el hosting no se quede apuntando a localhost (sin avisos de pago).
export const siteUrl = (req?: Request) =>
  (process.env.SITE_URL || (req ? new URL(req.url).origin : "") || "http://localhost:3000").replace(/\/$/, "");

export async function getProducts(ids: string[]): Promise<DbProduct[]> {
  const query = `*[_type=="producto" && slug.current in $ids]{"id":slug.current,nombre,precio,"disponible":coalesce(disponible,true),"stock":stock}`;
  const url = `${API}/query/${SANITY_DATASET}?query=${encodeURIComponent(query)}&$ids=${encodeURIComponent(JSON.stringify(ids))}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Sanity ${res.status}`);
  return (await res.json()).result;
}

export async function mutate(mutations: unknown[]) {
  const token = process.env.SANITY_WRITE_TOKEN;
  if (!token) throw new Error("Falta SANITY_WRITE_TOKEN");
  const res = await fetch(`${API}/mutate/${SANITY_DATASET}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ mutations }),
  });
  return { ok: res.ok, status: res.status, body: await res.text() };
}
