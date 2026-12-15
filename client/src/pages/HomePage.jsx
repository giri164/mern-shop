import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { isCancel } from "axios";
import {
  AlertCircle,
  BookOpen,
  Camera,
  Footprints,
  Laptop,
  LayoutGrid,
  PackageSearch,
  Shirt,
  Smartphone,
  Watch,
} from "lucide-react";
import api from "../api/axios";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 8; // 2 rows on the 4-column layout

const CATEGORIES = [
  { name: "All", icon: LayoutGrid },
  { name: "Mobiles", icon: Smartphone },
  { name: "Laptops", icon: Laptop },
  { name: "Cameras", icon: Camera },
  { name: "Books", icon: BookOpen },
  { name: "Watches", icon: Watch },
  { name: "Apparel", icon: Shirt },
  { name: "Shoes", icon: Footprints },
];

function ProductSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-xl bg-white shadow-card">
      <div className="aspect-square bg-slate-200" />
      <div className="space-y-3 p-4">
        <div className="h-3 w-1/3 rounded bg-slate-200" />
        <div className="h-4 w-4/5 rounded bg-slate-200" />
        <div className="h-3 w-1/2 rounded bg-slate-200" />
        <div className="h-5 w-1/3 rounded bg-slate-200" />
        <div className="h-10 rounded-xl bg-slate-200" />
      </div>
    </div>
  );
}

export default function Home() {
  // search, category and page live in the URL so the back button and shared links work
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const page = Number(searchParams.get("page")) || 1;

  const [products, setProducts] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");

    api
      .get("/api/products", {
        params: {
          search: search || undefined,
          category: category || undefined,
          page,
          limit: PAGE_SIZE,
        },
        signal: controller.signal,
      })
      .then(({ data }) => {
        // adjust these keys if the backend wraps the list differently
        const list = Array.isArray(data) ? data : data.products ?? data.data ?? [];
        setProducts(list);
        setTotalPages(data.totalPages ?? data.pages ?? 1);
        setStatus("ready");
      })
      .catch((err) => {
        if (isCancel(err)) return; // a newer request replaced this one
        setStatus("error");
      });

    return () => controller.abort();
  }, [search, category, page, retryCount]);

  function updateParams(changes) {
    const next = new URLSearchParams(searchParams);
    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    // any filter change should send the user back to page 1
    if (!("page" in changes)) next.delete("page");
    setSearchParams(next);
  }

  function goToPage(nextPage) {
    updateParams({ page: nextPage > 1 ? String(nextPage) : "" });
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  }

  const hasFilters = Boolean(search || category);
  const heading = search ? `Results for "${search}"` : category || "All products";

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="relative mt-6 overflow-hidden rounded-xl bg-secondary px-6 py-14 text-white shadow-card sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-primary/50 blur-3xl" />
        <div className="relative max-w-xl">
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
            Everything you need, delivered to your door
          </h1>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            Phones, laptops, cameras, books and more from brands you trust, with honest
            reviews and quick delivery across India.
          </p>
          <a
            href="#products" onClick={e=>{e.preventDefault();document.getElementById("products")?.scrollIntoView()}}
            className="mt-8 inline-block rounded-xl bg-primary px-7 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            Shop Now
          </a>
        </div>
      </section>

      {/* Categories */}
      <section className="mt-10">
        <h2 className="text-xl font-bold text-secondary">Shop by category</h2>
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {CATEGORIES.map(({ name, icon: Icon }) => {
            const active = (name === "All" && !category) || name === category;
            return (
              <button
                key={name}
                type="button"
                onClick={() => updateParams({ category: name === "All" ? "" : name })}
                aria-pressed={active}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-primary text-white shadow-card"
                    : "bg-white text-ink shadow-card hover:text-primary hover:shadow-card-hover"
                }`}
              >
                <Icon size={18} />
                {name}
              </button>
            );
          })}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="mt-10 scroll-mt-24">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-secondary">{heading}</h2>
          {hasFilters && (
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="text-sm font-medium text-primary hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {status === "loading" && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: PAGE_SIZE }, (_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        )}

        {status === "error" && (
          <div className="rounded-xl bg-white px-6 py-16 text-center shadow-card">
            <AlertCircle size={40} className="mx-auto text-danger" />
            <h3 className="mt-4 text-lg font-semibold text-secondary">Couldn't load products</h3>
            <p className="mt-1 text-sm text-slate-500">
              Check your connection and give it another go.
            </p>
            <button
              type="button"
              onClick={() => setRetryCount((n) => n + 1)}
              className="mt-5 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
            >
              Try again
            </button>
          </div>
        )}

        {status === "ready" && products.length === 0 && (
          <div className="rounded-xl bg-white px-6 py-16 text-center shadow-card">
            <PackageSearch size={40} className="mx-auto text-slate-400" />
            <h3 className="mt-4 text-lg font-semibold text-secondary">No products found</h3>
            <p className="mt-1 text-sm text-slate-500">
              Try a different search term or pick another category.
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={() => setSearchParams({})}
                className="mt-5 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
              >
                Clear filters
              </button>
            )}
          </div>
        )}

        {status === "ready" && products.length > 0 && (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product._id ?? product.id} product={product} />
              ))}
            </div>
            <Pagination page={page} totalPages={totalPages} onChange={goToPage} />
          </>
        )}
      </section>
    </div>
  );
}
