import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import api from "../../api/axios";
import ProductCard from "../ProductCard";
import { productId } from "../../utils/catalog";

export function RailFrame({ title, subtitle, viewAll, accent, children, count }) {
  const track = useRef(null);
  const scroll = (dir) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.85, behavior: "smooth" });
  return (
    <section className="rail mt-12" aria-label={title}>
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          {accent && <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-accent">{accent}</span>}
          <h2 className="text-2xl font-black tracking-tight text-secondary sm:text-[1.7rem]">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {viewAll && <Link to={viewAll} className="mr-1 text-sm font-bold text-primary hover:underline">View all</Link>}
          {count > 4 && (
            <>
              <button type="button" onClick={() => scroll(-1)} aria-label={`Scroll ${title} left`} className="rail-arrow hidden h-10 w-10 place-items-center rounded-full sm:grid"><ChevronLeft size={18} /></button>
              <button type="button" onClick={() => scroll(1)} aria-label={`Scroll ${title} right`} className="rail-arrow hidden h-10 w-10 place-items-center rounded-full sm:grid"><ChevronRight size={18} /></button>
            </>
          )}
        </div>
      </div>
      <div ref={track} className="rail-track hide-scrollbar -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-4 pt-1">
        {children}
      </div>
    </section>
  );
}

export function RailSkeleton() {
  return Array.from({ length: 5 }, (_, i) => (
    <div key={i} className="w-[46%] shrink-0 animate-pulse rounded-[22px] bg-white/80 p-3 sm:w-[30%] lg:w-[19%]">
      <div className="aspect-square rounded-2xl bg-violet-100/70" />
      <div className="mt-3 h-3 w-1/3 rounded bg-slate-200" />
      <div className="mt-2 h-4 w-4/5 rounded bg-slate-200" />
      <div className="mt-2 h-4 w-1/2 rounded bg-slate-200" />
    </div>
  ));
}

export default function ProductRail({ title, subtitle, accent, params, viewAll, transform, limit = 12 }) {
  const [products, setProducts] = useState(null);
  const key = JSON.stringify(params);

  useEffect(() => {
    let active = true;
    api.get("/api/products", { params: { limit, ...JSON.parse(key) } })
      .then(({ data }) => {
        if (!active) return;
        const list = Array.isArray(data) ? data : data.products ?? [];
        setProducts(transform ? transform(list) : list);
      })
      .catch(() => active && setProducts([]));
    return () => { active = false; };
  }, [key, limit, transform]);

  if (products && products.length === 0) return null;
  return (
    <RailFrame title={title} subtitle={subtitle} accent={accent} viewAll={viewAll} count={products?.length ?? 5}>
      {!products ? <RailSkeleton /> : products.map((p) => (
        <div key={productId(p)} className="w-[46%] shrink-0 snap-start sm:w-[30%] lg:w-[19%]">
          <ProductCard product={p} compact />
        </div>
      ))}
    </RailFrame>
  );
}
