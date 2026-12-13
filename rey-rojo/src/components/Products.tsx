"use client";
import { useEffect, useState } from "react";
import { ArrowRight, Flame, Plus } from "lucide-react";
import { fetchProducts, SanityProduct } from "@/lib/sanity";
import { useCart, CartProduct } from "@/contexts/CartContext";
import { useLang } from "@/contexts/LangContext";
import { t } from "@/lib/i18n";

type Product = CartProduct & { heat: number; badge?: string; description: string; available: boolean };

const BASE_PRODUCTS: Omit<Product, "eyebrow" | "description" | "badge" | "available">[] = [
  { id: "salsa-190",    name: "Salsa picante de 190 ml",                    price: 38,  color: "red",    heat: 3 },
  { id: "salsa-50",     name: "Salsa picante de 50 ml",                     price: 15,  color: "orange", heat: 3 },
  { id: "polvo-75",     name: "Chile en polvo estilo botanero 75 gr",        price: 70,  color: "yellow", heat: 3 },
  { id: "tostado-130",  name: "Chile Yahualica Tostado y Martajado 130 g",   price: 120, color: "red",    heat: 4 },
  { id: "tostado-45",   name: "Chile Yahualica Tostado 45 g",                price: 30,  color: "orange", heat: 4 },
  { id: "seco-45",      name: "Chile Yahualica Seco 45 g",                   price: 27,  color: "yellow", heat: 4 },
  { id: "pulpa-240",    name: "Pulpa de fruta con chilito 240 g",            price: 60,  color: "ink",    heat: 1 },
  { id: "pulpa-90",     name: "Pulpa de fruta con chilito 90 g",             price: 35,  color: "ink",    heat: 1 },
];

function formatPrice(value: number) {
  return new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(value);
}

export default function Products() {
  const { add } = useCart();
  const { lang } = useLang();
  const txt = t[lang].products;
  const [remote, setRemote] = useState<SanityProduct[] | null>(null);

  useEffect(() => {
    fetchProducts().then((r) => { if (r.length) setRemote(r); }).catch(() => {});
  }, []);

  const fallback: Product[] = BASE_PRODUCTS.map((p, i) => ({
    ...p,
    eyebrow: txt.items[i].eyebrow,
    badge: txt.items[i].badge,
    description: txt.items[i].description,
    available: true,
  }));

  const products: Product[] = remote
    ? remote.map((p) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        color: p.color,
        heat: p.heat,
        image: p.image,
        eyebrow: (lang === "en" ? p.eyebrow_en : p.eyebrow_es) || p.eyebrow_es || "",
        badge: (lang === "en" ? p.badge_en : p.badge_es) || p.badge_es || undefined,
        description: (lang === "en" ? p.description_en : p.description_es) || p.description_es || "",
        available: p.available && (p.stock === undefined || p.stock === null || p.stock > 0),
      }))
    : fallback;

  return (
    <section className="section products-section" id="productos">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="kicker"><span className="kicker-line" />{txt.kicker}</div>
            <h2>{txt.h2[0]}<br /><em>{txt.h2[1]}</em></h2>
          </div>
          <p>{txt.desc}</p>
        </div>
        <div className="product-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
          {products.map((product, index) => (
            <article className={`product-card product-${product.color}`} key={product.id}>
              <div className="product-visual">
                {!product.available
                  ? <span className="product-badge">{lang === "en" ? "Sold out" : "Agotado"}</span>
                  : product.badge && <span className="product-badge">{product.badge}</span>}
                <span className="product-index">0{index + 1}</span>
                {product.image
                  ? <img src={product.image} alt={`${product.name} Rey Rojo`} />
                  : <div style={{ width: "92%", aspectRatio: "1", display: "grid", placeItems: "center", position: "relative", zIndex: 1 }}>
                      <span style={{ fontFamily: "'Bowlby One SC', sans-serif", fontSize: 28, color: "rgba(255,255,255,0.35)" }}>RR</span>
                    </div>
                }
                <div className="product-orbit" />
              </div>
              <div className="product-info">
                <span className="product-eyebrow">{product.eyebrow}</span>
                <div className="heat-level" aria-label={`${product.heat} de 4`}>
                  <span>{txt.heat}</span>
                  <span className="flames">
                    {[1, 2, 3, 4].map((f) => (
                      <Flame key={f} size={13} fill={f <= product.heat ? "currentColor" : "none"} className={f <= product.heat ? "flame-active" : "flame-muted"} />
                    ))}
                  </span>
                </div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-buy">
                  <strong>{formatPrice(product.price)}</strong>
                  <button className="add-button" disabled={!product.available} style={product.available ? undefined : { opacity: 0.4, cursor: "not-allowed" }} onClick={() => add({ id: product.id, name: product.name, eyebrow: product.eyebrow, price: product.price, color: product.color, image: product.image })} aria-label={`Añadir ${product.name}`}>
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="products-foot">
          <span>{txt.tax}</span>
          <button className="text-link">{txt.business} <ArrowRight size={16} /></button>
        </div>
      </div>
    </section>
  );
}
