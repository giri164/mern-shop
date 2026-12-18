import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { isCancel } from "axios";
import { AlertCircle, BadgeCheck, Banknote, CheckCircle2, ChevronRight, Heart, Loader2, PackageX, ShieldCheck, ShoppingBag, Star, Tag, Truck } from "lucide-react";
import api from "../api/axios";
import ProductImage from "../components/ProductImage";
import PincodeChecker from "../components/PincodeChecker";
import RelatedProducts from "../components/RelatedProducts";
import ProductRail from "../components/home/ProductRail";
import QuantitySelector from "../components/QuantitySelector";
import Reviews from "../components/Reviews";
import StateMessage from "../components/StateMessage";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { LOW_STOCK_LIMIT, formatPrice, getErrorMessage, getProductImage, getProductStock } from "../utils/helpers";
import { compactCount, discountOf } from "../utils/catalog";

const VIEWS = [
  { label: "Front", cls: "view-front" },
  { label: "Close-up", cls: "view-zoom" },
  { label: "Studio", cls: "view-studio" },
  { label: "Mood", cls: "view-mood" },
];

function DetailsSkeleton() {
  return (
    <div className="grid animate-pulse gap-8 lg:grid-cols-[1.05fr_1fr]">
      <div className="aspect-square rounded-[28px] bg-white/80" />
      <div className="space-y-4 rounded-[28px] bg-white/80 p-8">
        <div className="h-4 w-24 rounded bg-slate-200" />
        <div className="h-8 w-3/4 rounded bg-slate-200" />
        <div className="h-4 w-1/3 rounded bg-slate-200" />
        <div className="h-10 w-40 rounded bg-slate-200" />
        <div className="h-24 rounded bg-slate-200" />
        <div className="h-12 rounded-xl bg-slate-200" />
      </div>
    </div>
  );
}

function Gallery({ product }) {
  const [view, setView] = useState(0);
  const [zoom, setZoom] = useState(null);
  const src = getProductImage(product);
  return (
    <div className="gallery grid gap-3 sm:grid-cols-[84px_1fr]">
      <div className="order-2 flex gap-3 sm:order-1 sm:flex-col" role="tablist" aria-label="Product views">
        {VIEWS.map((v, i) => (
          <button key={v.label} type="button" role="tab" aria-selected={view === i} aria-label={`${v.label} view`} onClick={() => setView(i)} onMouseEnter={() => setView(i)} className={`gallery-thumb ${v.cls} aspect-square w-16 overflow-hidden rounded-2xl p-2 sm:w-full`}>
            <ProductImage src={src} alt="" iconSize={24} />
          </button>
        ))}
      </div>
      <div
        className={`gallery-main ${VIEWS[view].cls} relative order-1 aspect-square overflow-hidden rounded-[28px] sm:order-2`}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onMouseLeave={() => setZoom(null)}
      >
        <div className="h-full w-full p-10 transition-transform duration-200 ease-out" style={zoom ? { transform: "scale(1.7)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}>
          <ProductImage src={src} alt={product.name} iconSize={80} />
        </div>
        {product.tags?.[0] && <span className="absolute left-5 top-5 rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-primary shadow-sm">{product.tags[0]}</span>}
        <span className="pointer-events-none absolute bottom-4 right-4 hidden rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold text-muted sm:block">Hover to zoom</span>
      </div>
    </div>
  );
}

function DetailTabs({ product }) {
  const tabs = [
    { id: "description", label: "Description", body: <p className="whitespace-pre-line">{product.description}</p> },
    product.highlights?.length > 0 && {
      id: "highlights",
      label: "Highlights",
      body: (
        <ul className="grid gap-2 sm:grid-cols-2">
          {product.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-primary" /> {h}</li>
          ))}
        </ul>
      ),
    },
    product.ingredients && { id: "ingredients", label: "Ingredients", body: <p>{product.ingredients}</p> },
    product.howToUse && { id: "how", label: "How to use", body: <p>{product.howToUse}</p> },
  ].filter(Boolean);
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active) || tabs[0];
  return (
    <section className="detail-card mt-8 rounded-[28px] p-6 sm:p-8" aria-label="Product details">
      <div className="hide-scrollbar flex gap-6 overflow-x-auto border-b border-violet-100" role="tablist">
        {tabs.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={active === t.id} onClick={() => setActive(t.id)} className={`detail-tab shrink-0 pb-3 text-sm font-extrabold ${active === t.id ? "text-primary" : "text-muted hover:text-secondary"}`}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="pt-5 text-sm leading-7 text-slate-600" role="tabpanel">{current.body}</div>
    </section>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { notify } = useToast();
  const buyRef = useRef(null);

  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");
  const [retryCount, setRetryCount] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [wishlisted, setWishlisted] = useState(false);
  const [wishlistBusy, setWishlistBusy] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState("");
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    setQuantity(1);
    setFeedback(null);
    setSelectedVariant("");
    window.scrollTo(0, 0);

    api
      .get(`/api/products/${id}`, { signal: controller.signal })
      .then(({ data }) => {
        const found = data.product ?? data;
        if (!found || !found.name) {
          setStatus("notfound");
          return;
        }
        setProduct(found);
        setStatus("ready");
        const firstInStock = found.variants?.find((v) => Number(v.stock) > 0);
        if (firstInStock) setSelectedVariant(firstInStock.sku);
        const key = "shopnest_recent";
        let ids;
        try { ids = JSON.parse(localStorage.getItem(key) || "[]"); } catch { ids = []; }
        ids = [found._id || found.id || id, ...ids.filter((value) => value !== (found._id || found.id || id))].slice(0, 12);
        localStorage.setItem(key, JSON.stringify(ids));
        if (user) {
          api.post(`/api/recent/${id}`).catch(() => {});
          api.get("/api/wishlist").then(({ data }) =>
            setWishlisted((data.products || []).some((item) => (item._id || item.id) === id))
          ).catch(() => {});
        }
      })
      .catch((err) => {
        if (isCancel(err)) return;
        setStatus(err.response?.status === 404 ? "notfound" : "error");
      });

    return () => controller.abort();
  }, [id, retryCount, user]);

  useEffect(() => {
    const el = buyRef.current;
    if (!el || status !== "ready") return;
    const observer = new IntersectionObserver(([entry]) => setShowBar(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    observer.observe(el);
    return () => observer.disconnect();
  }, [status]);

  async function refreshProduct() {
    try {
      const { data } = await api.get(`/api/products/${id}`);
      setProduct(data.product ?? data);
    } catch {
      setFeedback({ type: "error", text: "Couldn't refresh the rating." });
    }
  }

  async function handleAddToCart() {
    if (!user) {
      navigate("/login", { state: { from: location } });
      return;
    }
    if (product?.variants?.length && !selectedVariant) {
      setFeedback({ type: "error", text: "Please choose a shade or size first." });
      return;
    }
    setAdding(true);
    setFeedback(null);
    try {
      await addToCart(id, quantity, selectedVariant);
      setFeedback({ type: "success", text: `Added ${quantity} to your bag.` });
      notify(`${product?.name || "Item"} added to your bag`);
    } catch (err) {
      setFeedback({ type: "error", text: getErrorMessage(err, "Couldn't add this item to your bag.") });
    } finally {
      setAdding(false);
    }
  }

  async function toggleWishlist() {
    if (!user) {
      navigate("/login", { state: { from: location } });
      return;
    }
    setWishlistBusy(true);
    try {
      if (wishlisted) {
        await api.delete(`/api/wishlist/${id}`);
        setWishlisted(false);
        notify("Removed from your wishlist", "info");
      } else {
        await api.post(`/api/wishlist/${id}`);
        setWishlisted(true);
        notify("Saved to your wishlist");
      }
    } catch (err) {
      setFeedback({ type: "error", text: getErrorMessage(err, "Couldn't update your wishlist.") });
    } finally {
      setWishlistBusy(false);
    }
  }

  if (status === "loading") {
    return (
      <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">
        <DetailsSkeleton />
      </div>
    );
  }

  if (status === "error" || status === "notfound") {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {status === "error" ? (
          <StateMessage
            icon={AlertCircle}
            iconClassName="text-danger"
            title="Couldn't load this product"
            action={<button type="button" onClick={() => setRetryCount((n) => n + 1)} className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white">Try again</button>}
          >
            Check your connection and give it another go.
          </StateMessage>
        ) : (
          <StateMessage
            icon={PackageX}
            title="Product not found"
            action={<Link to="/" className="inline-block rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white">Browse products</Link>}
          >
            This product may have been removed or the link is wrong.
          </StateMessage>
        )}
      </div>
    );
  }

  const variants = product.variants || [];
  const chosenVariant = variants.find((variant) => variant.sku === selectedVariant);
  const stock = variants.length ? (chosenVariant ? Number(chosenVariant.stock || 0) : 0) : getProductStock(product);
  const outOfStock = variants.length ? variants.every((v) => Number(v.stock || 0) <= 0) || (chosenVariant && stock <= 0) : stock <= 0;
  const lowStock = stock > 0 && stock <= LOW_STOCK_LIMIT;
  const rating = Number(product.rating) || 0;
  const reviewCount = product.numReviews ?? product.reviewCount ?? 0;
  const price = chosenVariant?.price ?? product.price;
  const off = discountOf({ price, mrp: product.mrp });
  const swatches = variants.some((v) => v.color);
  const optionLabel = product.category === "Makeup" ? "Shade" : product.category === "Fragrance" ? "Size" : "Option";

  const buyButton = (
    <button
      type="button"
      onClick={handleAddToCart}
      disabled={outOfStock || adding}
      className="buy-btn flex flex-1 items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-extrabold text-white disabled:cursor-not-allowed"
    >
      {adding ? <Loader2 size={19} className="animate-spin" /> : <ShoppingBag size={19} />}
      {outOfStock ? "Out of stock" : adding ? "Adding…" : "Add to Bag"}
    </button>
  );

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-16 pt-5 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted">
        <Link to="/" className="hover:text-primary">Home</Link>
        <ChevronRight size={13} />
        <Link to={`/?category=${encodeURIComponent(product.category)}`} className="hover:text-primary">{product.category}</Link>
        <ChevronRight size={13} />
        <span className="line-clamp-1 text-secondary">{product.name}</span>
      </nav>

      <div className="mt-4 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <Gallery product={product} />
        </div>

        <div className="buy-panel rounded-[28px] p-6 sm:p-8">
          <Link to={`/?brand=${encodeURIComponent(product.brand)}`} className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary hover:underline">{product.brand}</Link>
          <h1 className="mt-2 text-2xl font-black leading-tight tracking-tight text-secondary sm:text-[2rem]">{product.name}</h1>

          <a href="#reviews" onClick={(e) => { e.preventDefault(); document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-3 flex w-fit items-center gap-2 text-sm">
            <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2 py-0.5 text-xs font-extrabold text-white">{rating.toFixed(1)} <Star size={11} className="fill-current" /></span>
            <span className="font-semibold text-muted">{compactCount(reviewCount)} ratings & reviews</span>
          </a>

          <div className="mt-5 border-t border-violet-100 pt-5">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-3xl font-black text-secondary">{formatPrice(price)}</span>
              {off > 0 && (
                <>
                  <span className="text-sm text-muted">MRP <span className="line-through">{formatPrice(product.mrp)}</span></span>
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-sm font-extrabold text-emerald-700">{off}% Off</span>
                </>
              )}
            </div>
            <p className="mt-1 text-xs text-muted">Inclusive of all taxes</p>
          </div>

          {variants.length > 0 && (
            <fieldset className="mt-6">
              <legend className="mb-3 text-sm font-bold text-secondary">
                {optionLabel}: <span className="font-semibold text-primary">{chosenVariant?.name || [chosenVariant?.color, chosenVariant?.size].filter(Boolean).join(" / ") || "Choose one"}</span>
              </legend>
              <div className="flex flex-wrap gap-2.5">
                {variants.map((variant) => {
                  const label = variant.name || [variant.color, variant.size].filter(Boolean).join(" / ") || variant.sku;
                  const empty = Number(variant.stock || 0) <= 0;
                  const selected = selectedVariant === variant.sku;
                  return swatches && /^#/.test(variant.color) ? (
                    <button key={variant.sku} type="button" title={label + (empty ? " (out of stock)" : "")} aria-label={label + (empty ? ", out of stock" : "")} aria-pressed={selected} disabled={empty} onClick={() => { setSelectedVariant(variant.sku); setQuantity(1); }} className={`swatch relative h-10 w-10 rounded-full ${selected ? "swatch-on" : ""} ${empty ? "swatch-empty" : ""}`} style={{ "--sw": variant.color }} />
                  ) : (
                    <button key={variant.sku} type="button" aria-pressed={selected} disabled={empty} onClick={() => { setSelectedVariant(variant.sku); setQuantity(1); }} className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${selected ? "border-primary bg-primary-soft text-primary shadow-[0_3px_0_#ddd6fe]" : "border-violet-100 text-secondary hover:border-violet-300"} disabled:cursor-not-allowed disabled:opacity-40 disabled:line-through`}>
                      {label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          <div className="mt-5">
            {outOfStock && <p className="font-bold text-danger">Out of stock</p>}
            {!outOfStock && lowStock && <p className="w-fit rounded-xl bg-amber-50 px-3 py-1.5 text-sm font-bold text-amber-700">Hurry, only {stock} left</p>}
            {!outOfStock && !lowStock && <p className="text-sm font-bold text-success">In stock · ready to ship</p>}
          </div>

          {!outOfStock && (
            <div className="mt-5 flex items-center gap-4">
              <span className="text-sm font-bold text-secondary">Qty</span>
              <QuantitySelector value={quantity} max={Math.max(1, stock)} onChange={setQuantity} />
            </div>
          )}

          <div ref={buyRef} className="mt-6 flex gap-3">
            {buyButton}
            <button type="button" onClick={toggleWishlist} disabled={wishlistBusy} aria-pressed={wishlisted} aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"} className="wish-btn grid w-16 shrink-0 place-items-center rounded-2xl">
              <Heart size={22} className={wishlisted ? "fill-pink-500 text-pink-500" : "text-secondary"} />
            </button>
          </div>

          {feedback && (
            <div role={feedback.type === "error" ? "alert" : "status"} className={`mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border px-4 py-3 text-sm ${feedback.type === "success" ? "border-green-200 bg-green-50 text-success" : "border-red-200 bg-red-50 text-danger"}`}>
              {feedback.type === "success" && <CheckCircle2 size={18} />}
              <span>{feedback.text}</span>
              {feedback.type === "success" && <Link to="/cart" className="font-semibold underline">View bag</Link>}
            </div>
          )}

          <div className="offers-card mt-6 rounded-2xl p-4">
            <p className="flex items-center gap-2 text-sm font-extrabold text-secondary"><Tag size={16} className="text-accent" /> Offers for you</p>
            <ul className="mt-3 space-y-2.5 text-sm text-secondary">
              <li className="flex gap-2"><span className="coupon-code">WELCOME10</span> Extra 10% off on orders above ₹500 (up to ₹2,000)</li>
              <li className="flex gap-2"><Truck size={16} className="mt-0.5 shrink-0 text-primary" /> Free delivery on orders above ₹500</li>
              <li className="flex gap-2"><Banknote size={16} className="mt-0.5 shrink-0 text-primary" /> Cash on Delivery on orders up to ₹10,000</li>
            </ul>
          </div>

          <div className="mt-5">
            <PincodeChecker />
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2 text-center text-[11px] font-bold text-secondary">
            {[[BadgeCheck, "100% genuine"], [ShieldCheck, "Secure payments"], [Banknote, "COD available"]].map(([Icon, label]) => (
              <span key={label} className="flex flex-col items-center gap-1.5 rounded-2xl bg-violet-50/70 px-2 py-3"><Icon size={20} className="text-primary" />{label}</span>
            ))}
          </div>
        </div>
      </div>

      <DetailTabs product={product} />
      <Reviews productId={id} onReviewPosted={refreshProduct} rating={rating} reviewCount={reviewCount} />
      <ProductRail title={`More from ${product.brand}`} accent="Same brand" params={{ brand: product.brand, sort: "popularity" }} viewAll={`/?brand=${encodeURIComponent(product.brand)}`} limit={10} />
      <RelatedProducts productId={id} />

      <div className={`sticky-buy fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 px-4 py-3 transition-transform lg:hidden ${showBar ? "translate-y-0" : "translate-y-full"}`} aria-hidden={!showBar}>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold text-muted">{product.name}</p>
          <p className="text-lg font-black text-secondary">{formatPrice(price)} {off > 0 && <span className="text-xs font-extrabold text-emerald-600">{off}% off</span>}</p>
        </div>
        <button type="button" onClick={handleAddToCart} disabled={outOfStock || adding} tabIndex={showBar ? 0 : -1} className="buy-btn flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold text-white">
          <ShoppingBag size={17} /> {outOfStock ? "Sold out" : "Add to Bag"}
        </button>
      </div>
    </div>
  );
}
