export const SANITY_PROJECT_ID = "eewjzggh";
export const SANITY_DATASET = "production";
const API_VERSION = "2024-01-01";

export type SanityProduct = {
  id: string;
  name: string;
  price: number;
  color: string;
  heat: number;
  image?: string;
  available: boolean;
  stock?: number;
  eyebrow_es?: string;
  eyebrow_en?: string;
  badge_es?: string;
  badge_en?: string;
  description_es?: string;
  description_en?: string;
};

const QUERY = `*[_type == "producto"] | order(orden asc){
  "id": slug.current,
  "name": nombre,
  "price": precio,
  color,
  "heat": picor,
  "image": imagen.asset->url,
  "available": coalesce(disponible, true),
  stock,
  "eyebrow_es": eyebrow.es, "eyebrow_en": eyebrow.en,
  "badge_es": badge.es, "badge_en": badge.en,
  "description_es": descripcion.es, "description_en": descripcion.en
}`;

export async function fetchProducts(): Promise<SanityProduct[]> {
  const url = `https://${SANITY_PROJECT_ID}.apicdn.sanity.io/v${API_VERSION}/data/query/${SANITY_DATASET}?query=${encodeURIComponent(QUERY)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Sanity ${res.status}`);
  const json = await res.json();
  return json.result as SanityProduct[];
}
