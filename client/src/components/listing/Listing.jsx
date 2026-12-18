import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { isCancel } from "axios";
import { AlertCircle, ChevronRight, PackageSearch, Search, SlidersHorizontal, Star, X } from "lucide-react";
import api from "../../api/axios";
import ProductCard from "../ProductCard";
import Pagination from "../Pagination";
import { CATEGORIES, PRICE_RANGES, SORTS, TAGS, productId } from "../../utils/catalog";

const PAGE_SIZE = 24;

function FilterGroup({ title, children, open = true }) {
  return (
    <details open={open} className="filter-group border-b border-violet-100 py-4 last:border-0">
      <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-extrabold text-secondary">
        {title}
        <ChevronRight size={16} className="filter-chevron text-muted transition" />
      </summary>
      <div className="mt-3">{children}</div>
    </details>
  );
}

function Check({ checked, onChange, children, count }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1.5 text-sm text-secondary hover:bg-violet-50">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4 w-4 accent-primary" />
      <span className="flex-1">{children}</span>
      {count !== undefined && <span className="text-xs text-muted">{count}</span>}
    </label>
  );
}

function Filters({ params, update, facets }) {
  const [brandQuery, setBrandQuery] = useState("");
  const category = params.get("category") || "";
  const brands = (params.get("brand") || "").split(",").filter(Boolean);
  const tag = params.get("tag") || "";
  const rating = params.get("rating") || "";
  const minPrice = params.get("minPrice") || "";
  const maxPrice = params.get("maxPrice") || "";
  const toggleBrand = (name) => {
    const next = brands.includes(name) ? brands.filter((b) => b !== name) : [...brands, name];
    update({ brand: next.join(",") });
  };
  const brandList = (facets?.brands || []).filter((b) => b.name.toLowerCase().includes(brandQuery.toLowerCase()));

  return (
    <div>
      <FilterGroup title="Category">
        <div className="max-h-64 space-y-0.5 overflow-y-auto pr-1">
          <button type="button" onClick={() => update({ category: "", brand: "" })} className={`block w-full rounded-lg px-2 py-1.5 text-left text-sm ${!category ? "bg-primary-soft font-bold text-primary" : "text-secondary hover:bg-violet-50"}`}>All categories</button>
          {CATEGORIES.map((c) => (
            <button key={c.name} type="button" onClick={() => update({ category: c.name, brand: "" })} className={`block w-full rounded-lg px-2 py-1.5 text-left text-sm ${category === c.name ? "bg-primary-soft font-bold text-primary" : "text-secondary hover:bg-violet-50"}`}>
              {c.name}
            </button>
          ))}
        </div>
      </FilterGroup>
      <FilterGroup title="Brand">
        <label className="relative mb-2 block">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input value={brandQuery} onChange={(e) => setBrandQuery(e.target.value)} placeholder="Search brands" aria-label="Search brands" className="w-full rounded-xl border border-violet-100 py-2 pl-8 pr-3 text-sm" />
        </label>
        <div className="max-h-56 overflow-y-auto pr-1">
          {brandList.map((b) => (
            <Check key={b.name} checked={brands.includes(b.name)} onChange={() => toggleBrand(b.name)} count={b.count}>{b.name}</Check>
          ))}
          {!brandList.length && <p className="px-1 text-xs text-muted">No brands match.</p>}
        </div>
      </FilterGroup>
      <FilterGroup title="Price">
        {PRICE_RANGES.map((r) => {
          const active = minPrice === r.min && maxPrice === r.max;
          return (
            <Check key={r.label} checked={active} onChange={() => update(active ? { minPrice: "", maxPrice: "" } : { minPrice: r.min, maxPrice: r.max })}>{r.label}</Check>
          );
        })}
      </FilterGroup>
      <FilterGroup title="Customer rating">
        {["4.5", "4", "3"].map((r) => (
          <Check key={r} checked={rating === r} onChange={() => update({ rating: rating === r ? "" : r })}>
            <span className="inline-flex items-center gap-1">{r} <Star size={12} className="fill-amber-400 text-amber-400" /> & above</span>
          </Check>
        ))}
      </FilterGroup>
      <FilterGroup title="Collections" open={false}>
        {TAGS.map((t) => (
          <Check key={t} checked={tag === t} onChange={() => update({ tag: tag === t ? "" : t })}>{t}</Check>
        ))}
      </FilterGroup>
      <FilterGroup title="Availability" open={false}>
        <Check checked={params.get("inStock") === "true"} onChange={(e) => update({ inStock: e.target.checked ? "true" : "" })}>In stock only</Check>
      </FilterGroup>
    </div>
  );
}

export default function Listing() {
  const [params, setParams] = useSearchParams();
  const [state, setState] = useState({ status: "loading", products: [], pages: 1, total: null });
  const [facets, setFacets] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const [retry, setRetry] = useState(0);
  const page = Number(params.get("page")) || 1;
  const category = params.get("category") || "";
  const search = params.get("search") || "";
  const sort = params.get("sort") || "popularity";
  const query = params.toString();

  useEffect(() => {
    const controller = new AbortController();
    const p = Object.fromEntries(new URLSearchParams(query));
    setState((s) => ({ ...s, status: "loading" }));
    api.get("/api/products", { params: { sort: "popularity", ...p, page, limit: PAGE_SIZE }, signal: controller.signal })
      .then(({ data }) => setState({ status: "ready", products: data.products ?? [], pages: data.pages ?? data.totalPages ?? 1, total: data.total ?? null }))
      .catch((err) => !isCancel(err) && setState((s) => ({ ...s, status: "error" })));
    return () => controller.abort();
  }, [query, page, retry]);

  useEffect(() => {
    let active = true;
    api.get("/api/products/facets", { params: { category: category || undefined } })
      .then(({ data }) => active && setFacets(data))
      .catch(() => active && setFacets({ brands: [] }));
    return () => { active = false; };
  }, [category]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawer]);

  function update(changes) {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    if (!("page" in changes)) next.delete("page");
    setParams(next);
  }

  const chips = (() => {
    const list = [];
    (params.get("brand") || "").split(",").filter(Boolean).forEach((b) => list.push({ label: b, clear: () => update({ brand: (params.get("brand") || "").split(",").filter((x) => x && x !== b).join(",") }) }));
    if (params.get("minPrice") || params.get("maxPrice")) list.push({ label: PRICE_RANGES.find((r) => r.min === (params.get("minPrice") || "") && r.max === (params.get("maxPrice") || ""))?.label || `₹${params.get("minPrice") || 0} – ₹${params.get("maxPrice") || "∞"}`, clear: () => update({ minPrice: "", maxPrice: "" }) });
    if (params.get("rating")) list.push({ label: `${params.get("rating")}★ & above`, clear: () => update({ rating: "" }) });
    if (params.get("tag")) list.push({ label: params.get("tag"), clear: () => update({ tag: "" }) });
    if (params.get("inStock")) list.push({ label: "In stock", clear: () => update({ inStock: "" }) });
    return list;
  })();

  const brandOnly = !category && !search && params.get("brand") && !params.get("brand").includes(",");
  const heading = search ? `Results for “${search}”` : category || (brandOnly ? params.get("brand") : params.get("tag") ? `${params.get("tag")} picks` : "All products");

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-16 pt-5 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-muted">
        <Link to="/" className="hover:text-primary">Home</Link>
        <ChevronRight size={13} />
        <span className="text-secondary">{heading}</span>
      </nav>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-2xl font-black tracking-tight text-secondary sm:text-3xl">
          {heading}
          {state.total !== null && <span className="ml-2 align-middle text-sm font-semibold text-muted">({state.total} items)</span>}
        </h1>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setDrawer(true)} className="keycap flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold lg:hidden">
            <SlidersHorizontal size={16} /> Filters{chips.length ? ` (${chips.length})` : ""}
          </button>
          <label className="flex items-center gap-2 text-sm font-semibold text-muted">
            <span className="hidden sm:inline">Sort by</span>
            <select value={sort} onChange={(e) => update({ sort: e.target.value === "popularity" ? "" : e.target.value })} className="sort-select rounded-xl border border-violet-100 bg-white px-3 py-2 text-sm font-bold text-secondary">
              {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </label>
        </div>
      </div>
      {chips.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {chips.map((c) => (
            <button key={c.label} type="button" onClick={c.clear} className="flex items-center gap-1 rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-primary hover:bg-violet-200">
              {c.label} <X size={13} />
            </button>
          ))}
          <button type="button" onClick={() => setParams(category ? { category } : search ? { search } : {})} className="text-xs font-bold text-muted underline hover:text-primary">Clear all</button>
        </div>
      )}

      <div className="mt-6 grid gap-7 lg:grid-cols-[250px_1fr]">
        <aside className="filter-panel hidden self-start rounded-[22px] px-5 py-1 lg:sticky lg:top-36 lg:block" aria-label="Filters">
          <Filters params={params} update={update} facets={facets} />
        </aside>

        <section aria-live="polite">
          {state.status === "error" && (
            <div className="rounded-[22px] bg-white px-6 py-16 text-center shadow-card">
              <AlertCircle size={40} className="mx-auto text-danger" />
              <h2 className="mt-4 text-lg font-bold text-secondary">Couldn't load products</h2>
              <button type="button" onClick={() => setRetry((n) => n + 1)} className="mt-5 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white">Try again</button>
            </div>
          )}
          {state.status !== "error" && state.status === "ready" && state.products.length === 0 && (
            <div className="rounded-[22px] bg-white px-6 py-16 text-center shadow-card">
              <PackageSearch size={44} className="mx-auto text-violet-300" />
              <h2 className="mt-4 text-lg font-bold text-secondary">No products match these filters</h2>
              <p className="mt-1 text-sm text-muted">Try removing a filter or searching for something else.</p>
              <button type="button" onClick={() => setParams({})} className="mt-5 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white">Clear all filters</button>
            </div>
          )}
          {state.status !== "error" && (state.status === "loading" || state.products.length > 0) && (
            <>
              <div className={`grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4 ${state.status === "loading" ? "opacity-60" : ""}`}>
                {state.status === "loading" && !state.products.length
                  ? Array.from({ length: 8 }, (_, i) => <div key={i} className="aspect-[3/5] animate-pulse rounded-[22px] bg-white/80" />)
                  : state.products.map((p) => <ProductCard key={productId(p)} product={p} />)}
              </div>
              <Pagination page={page} totalPages={state.pages} onChange={(n) => { update({ page: n > 1 ? String(n) : "" }); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
            </>
          )}
        </section>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button type="button" className="absolute inset-0 bg-slate-950/50" onClick={() => setDrawer(false)} aria-label="Close filters" />
          <div className="drawer-in absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-white">
            <div className="flex items-center justify-between border-b border-violet-100 px-5 py-4">
              <strong className="text-lg text-secondary">Filters</strong>
              <button type="button" onClick={() => setDrawer(false)} aria-label="Close filters" className="rounded-full p-1.5 hover:bg-violet-50"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-5">
              <Filters params={params} update={update} facets={facets} />
            </div>
            <div className="border-t border-violet-100 p-4">
              <button type="button" onClick={() => setDrawer(false)} className="w-full rounded-xl bg-primary py-3 text-sm font-bold text-white">Show {state.total ?? ""} results</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
