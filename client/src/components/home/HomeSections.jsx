import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Banknote, Clock, ShieldCheck, Truck } from "lucide-react";
import api from "../../api/axios";
import ProductCard from "../ProductCard";
import { RailFrame, RailSkeleton } from "./ProductRail";
import { CATEGORIES, art, discountOf, productId } from "../../utils/catalog";

export function OfferTicker() {
  const items = [
    "Extra 10% off on your first order with WELCOME10",
    "Free delivery on orders above ₹500",
    "Cash on Delivery available up to ₹10,000",
    "100% genuine products from verified brands",
    "Cancel any time before your order ships",
  ];
  return (
    <div className="offer-ticker overflow-hidden text-xs font-semibold text-white sm:text-sm" aria-label="Current offers">
      <div className="offer-ticker-track flex w-max gap-12 py-2">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-2 whitespace-nowrap" aria-hidden={i >= items.length}>
            <span className="h-1.5 w-1.5 rounded-full bg-pink-300" /> {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function CategoryCircles() {
  return (
    <section className="mt-10" aria-labelledby="cat-heading">
      <h2 id="cat-heading" className="sr-only">Shop by category</h2>
      <div className="hide-scrollbar -mx-1 flex gap-3 overflow-x-auto px-1 pb-2 sm:gap-5 lg:justify-between">
        {CATEGORIES.map((c) => (
          <Link key={c.name} to={`/?category=${encodeURIComponent(c.name)}`} className="cat-bubble group flex w-20 shrink-0 flex-col items-center gap-2 text-center sm:w-24">
            <span className="cat-bubble-ring grid h-20 w-20 place-items-center rounded-full sm:h-[5.5rem] sm:w-[5.5rem]" style={{ "--tint": c.tint }}>
              <img src={c.image} alt="" loading="lazy" className="h-14 w-14 object-contain transition duration-300 group-hover:-translate-y-1 group-hover:scale-110 sm:h-16 sm:w-16" />
            </span>
            <span className="text-xs font-bold text-secondary group-hover:text-primary sm:text-[13px]">{c.short || c.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function useCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  const left = Math.max(0, end.getTime() - now);
  return [Math.floor(left / 3600000), Math.floor(left / 60000) % 60, Math.floor(left / 1000) % 60].map((n) => String(n).padStart(2, "0"));
}

export function DealsOfTheDay() {
  const [products, setProducts] = useState(null);
  const [h, m, s] = useCountdown();
  useEffect(() => {
    let active = true;
    api.get("/api/products", { params: { sort: "popularity", limit: 50, inStock: "true" } })
      .then(({ data }) => {
        if (!active) return;
        const list = (data.products ?? []).filter((p) => discountOf(p) >= 20);
        setProducts(list.sort((a, b) => discountOf(b) - discountOf(a)).slice(0, 12));
      })
      .catch(() => active && setProducts([]));
    return () => { active = false; };
  }, []);
  if (products && !products.length) return null;
  return (
    <div className="deals-panel mt-12 rounded-[28px] p-5 sm:p-7">
      <div className="-mt-12">
        <RailFrame
          title="Deals of the day"
          accent="Ends at midnight"
          subtitle={
            <span className="flex items-center gap-2">
              <Clock size={15} className="text-accent" />
              <span className="flex gap-1 font-mono text-sm font-bold text-secondary">
                {[h, m, s].map((v, i) => <span key={i} className="countdown-cell rounded-md px-1.5 py-0.5">{v}</span>)}
              </span>
              left on today's prices
            </span>
          }
          count={products?.length ?? 5}
        >
          {!products ? <RailSkeleton /> : products.map((p) => (
            <div key={productId(p)} className="w-[46%] shrink-0 snap-start sm:w-[30%] lg:w-[19%]">
              <ProductCard product={p} compact />
            </div>
          ))}
        </RailFrame>
      </div>
    </div>
  );
}

const PROMOS = [
  { title: "Skincare under ₹599", text: "Serums, toners & SPF", to: "/?category=Skincare&maxPrice=599", img: art("hyaluronic-acid-2-serum"), cls: "promo-peach" },
  { title: "The Fragrance Studio", text: "Minis to signature parfums", to: "/?category=Fragrance&sort=rating", img: art("smoky-vetiver-parfum"), cls: "promo-lilac" },
  { title: "Grooming for him", text: "Trimmers, beard & hair", to: "/?category=Men%27s%20Grooming", img: art("all-in-one-grooming-kit-12-in-1"), cls: "promo-mint" },
  { title: "Top-rated audio", text: "Earbuds, ANC & speakers", to: "/?category=Audio&sort=rating", img: art("echo-buds-neo"), cls: "promo-sky" },
];

export function PromoTiles() {
  return (
    <section className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Featured collections">
      {PROMOS.map((p) => (
        <Link key={p.title} to={p.to} className={`promo-tile ${p.cls} group relative flex min-h-48 flex-col justify-between overflow-hidden rounded-[24px] p-5`}>
          <div className="relative z-10">
            <h3 className="text-lg font-black leading-tight text-secondary sm:text-xl">{p.title}</h3>
            <p className="mt-1 text-xs font-medium text-secondary/70 sm:text-sm">{p.text}</p>
          </div>
          <span className="relative z-10 inline-flex items-center gap-1 text-sm font-extrabold text-secondary">Shop now <ArrowRight size={15} className="transition group-hover:translate-x-1" /></span>
          <img src={p.img} alt="" loading="lazy" className="absolute -bottom-3 -right-3 h-36 w-36 object-contain transition duration-500 group-hover:-rotate-6 group-hover:scale-110 sm:h-40 sm:w-40" />
        </Link>
      ))}
    </section>
  );
}

const BRAND_COLORS = ["#7c3aed", "#db2777", "#0f766e", "#b45309", "#1d4ed8", "#be123c", "#4338ca", "#047857", "#9333ea", "#c2410c", "#0369a1", "#a21caf"];

export function BrandWall() {
  const [brands, setBrands] = useState([]);
  useEffect(() => {
    let active = true;
    api.get("/api/products/facets").then(({ data }) => active && setBrands((data.brands || []).slice(0, 12))).catch(() => {});
    return () => { active = false; };
  }, []);
  if (!brands.length) return null;
  return (
    <section className="mt-14" aria-labelledby="brands-heading">
      <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-accent">Only the real thing</span>
      <h2 id="brands-heading" className="text-2xl font-black tracking-tight text-secondary sm:text-[1.7rem]">Top brands</h2>
      <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {brands.map((b, i) => (
          <Link key={b.name} to={`/?brand=${encodeURIComponent(b.name)}`} className="brand-tile group flex aspect-[5/3] flex-col items-center justify-center rounded-2xl px-2 text-center" style={{ "--brand": BRAND_COLORS[i % BRAND_COLORS.length] }}>
            <span className="brand-mark text-base font-black uppercase tracking-[0.12em] sm:text-lg">{b.name}</span>
            <span className="mt-1 text-[11px] font-semibold text-muted">{b.count} products</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function TrustStrip() {
  const items = [
    { icon: BadgeCheck, title: "100% genuine", text: "Sourced from brands & authorised sellers" },
    { icon: Truck, title: "Free delivery", text: "On every order above ₹500" },
    { icon: Banknote, title: "Cash on Delivery", text: "Pay at your door, up to ₹10,000" },
    { icon: ShieldCheck, title: "Secure checkout", text: "Razorpay with UPI, cards & wallets" },
  ];
  return (
    <section className="trust-strip mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] lg:grid-cols-4" aria-label="Why shop with ShopNest">
      {items.map(({ icon: Icon, title, text }) => (
        <div key={title} className="flex items-center gap-3 bg-white/90 p-5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary"><Icon size={21} /></span>
          <span>
            <strong className="block text-sm text-secondary">{title}</strong>
            <span className="text-xs text-muted">{text}</span>
          </span>
        </div>
      ))}
    </section>
  );
}
