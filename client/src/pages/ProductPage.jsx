import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { isCancel } from "axios";
import { AlertCircle, AlertTriangle, ArrowLeft, CheckCircle2, Heart, Loader2, PackageX, ShoppingCart } from "lucide-react";
import api from "../api/axios";
import ProductImage from "../components/ProductImage";
import QuantitySelector from "../components/QuantitySelector";
import Reviews from "../components/Reviews";
import StarRating from "../components/StarRating";
import StateMessage from "../components/StateMessage";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import {
  LOW_STOCK_LIMIT,
  formatPrice,
  getErrorMessage,
  getProductImage,
  getProductStock,
} from "../utils/helpers";

function DetailsSkeleton() {
  return (
    <div className="grid animate-pulse gap-8 rounded-xl bg-white p-5 shadow-card sm:p-8 lg:grid-cols-2">
      <div className="aspect-square rounded-xl bg-slate-200" />
      <div className="space-y-4">
        <div className="h-5 w-24 rounded bg-slate-200" />
        <div className="h-8 w-3/4 rounded bg-slate-200" />
        <div className="h-4 w-1/3 rounded bg-slate-200" />
        <div className="h-8 w-32 rounded bg-slate-200" />
        <div className="h-24 rounded bg-slate-200" />
        <div className="h-12 rounded-xl bg-slate-200" />
      </div>
    </div>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error | notfound
  const [retryCount, setRetryCount] = useState(0);

  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: "success" | "error", text }
  const [wishlisted, setWishlisted] = useState(false);
  const [recent, setRecent] = useState([]);
  const [wishlistBusy, setWishlistBusy] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState("");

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
        const key = "shopnest_recent";
        let ids = [];
        try { ids = JSON.parse(localStorage.getItem(key) || "[]"); } catch {}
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
  }, [id, retryCount]);

  // called after a new review so the average rating / review count update
  async function refreshProduct() {
    try {
      const { data } = await api.get(`/api/products/${id}`);
      setProduct(data.product ?? data);
    } catch {
      // not a big deal, the reviews list is already up to date
    }
  }

  async function handleAddToCart() {
    if (!user) {
      navigate("/login", { state: { from: location } });
      return;
    }
    if (product?.variants?.length && !selectedVariant) {
      setFeedback({ type: "error", text: "Please select a variant." });
      return;
    }

    setAdding(true);
    setFeedback(null);
    try {
      await addToCart(id, quantity, selectedVariant);
      setFeedback({ type: "success", text: `Added ${quantity} to your cart.` });
    } catch (err) {
      setFeedback({
        type: "error",
        text: getErrorMessage(err, "Couldn't add this item to your cart."),
      });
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
      } else {
        await api.post(`/api/wishlist/${id}`);
        setWishlisted(true);
      }
    } catch (err) {
      setFeedback({ type: "error", text: getErrorMessage(err, "Couldn't update your wishlist.") });
    } finally {
      setWishlistBusy(false);
    }
  }

  const backLink = (
    <Link
      to="/"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-primary"
    >
      <ArrowLeft size={16} />
      Back to products
    </Link>
  );

  if (status === "loading") {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {backLink}
        <div className="mt-4">
          <DetailsSkeleton />
        </div>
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
            action={
              <button
                type="button"
                onClick={() => setRetryCount((n) => n + 1)}
                className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
              >
                Try again
              </button>
            }
          >
            Check your connection and give it another go.
          </StateMessage>
        ) : (
          <StateMessage
            icon={PackageX}
            title="Product not found"
            action={
              <Link
                to="/"
                className="inline-block rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
              >
                Browse products
              </Link>
            }
          >
            This product may have been removed or the link is wrong.
          </StateMessage>
        )}
      </div>
    );
  }

  const chosenVariant = product.variants?.find((variant) => variant.sku === selectedVariant);
  const stock = product.variants?.length
    ? (chosenVariant ? Number(chosenVariant.stock || 0) : 0)
    : getProductStock(product);
  const outOfStock = stock <= 0;
  const lowStock = stock > 0 && stock <= LOW_STOCK_LIMIT;
  const rating = Number(product.rating) || 0;
  const reviewCount = product.numReviews ?? product.reviewCount ?? 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {backLink}

      <div className="mt-4 grid gap-8 rounded-xl bg-white p-5 shadow-card sm:p-8 lg:grid-cols-2 lg:gap-12">
        <div className="aspect-square overflow-hidden rounded-xl bg-slate-100">
          <ProductImage src={getProductImage(product)} alt={product.name} iconSize={64} />
        </div>

        <div className="flex flex-col">
          {product.category && (
            <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {product.category}
            </span>
          )}

          <p className="mt-3 text-sm font-medium text-slate-500">{product.brand}</p>
          <h1 className="mt-1 text-2xl font-bold leading-tight text-secondary sm:text-3xl">
            {product.name}
          </h1>

          <a href="#reviews" onClick={e=>{e.preventDefault();document.getElementById("reviews")?.scrollIntoView()}} className="mt-3 flex w-fit items-center gap-2 text-sm">
            <StarRating value={rating} />
            <span className="font-medium">{rating.toFixed(1)}</span>
            <span className="text-slate-500">({reviewCount} reviews)</span>
          </a>

          <p className="mt-5 text-3xl font-bold text-secondary">{formatPrice(chosenVariant?.price ?? product.price)}</p>

          <div className="mt-4">
            {outOfStock && <p className="font-medium text-danger">Out of stock</p>}
            {!outOfStock && !lowStock && <p className="font-medium text-success">In stock</p>}
            {lowStock && (
              <p className="flex w-fit items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-sm font-medium text-amber-700">
                <AlertTriangle size={16} />
                Hurry, only {stock} left in stock
              </p>
            )}
          </div>

          <p className="mt-5 whitespace-pre-line text-sm leading-relaxed text-slate-600">
            {product.description}
          </p>

          {product.variants?.length > 0 && (
            <fieldset className="mt-5">
              <legend className="mb-2 text-sm font-semibold text-ink">Choose an option</legend>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant.sku}
                    type="button"
                    onClick={() => { setSelectedVariant(variant.sku); setQuantity(1); }}
                    aria-pressed={selectedVariant === variant.sku}
                    disabled={Number(variant.stock || 0) <= 0}
                    className={`rounded-xl border px-4 py-2 text-sm font-medium ${selectedVariant === variant.sku ? "border-primary bg-primary/10 text-primary" : "border-slate-300 text-secondary"} disabled:cursor-not-allowed disabled:opacity-50`}
                  >
                    {variant.name || [variant.color, variant.size].filter(Boolean).join(" / ") || variant.sku}
                    {Number(variant.stock || 0) <= 0 ? " - unavailable" : ""}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <div className="mt-auto border-t border-slate-100 pt-6">
            {!outOfStock && (
              <div className="mb-5 flex items-center gap-4">
                <span className="text-sm font-medium text-ink">Quantity</span>
                <QuantitySelector value={quantity} max={stock} onChange={setQuantity} />
                <span className="text-xs text-slate-500">{stock} available</span>
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={outOfStock || adding}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto sm:min-w-56"
            >
              {adding ? <Loader2 size={18} className="animate-spin" /> : <ShoppingCart size={18} />}
              {outOfStock ? "Out of stock" : adding ? "Adding..." : "Add to Cart"}
            </button>
            <button
              type="button"
              onClick={toggleWishlist}
              disabled={wishlistBusy}
              aria-pressed={wishlisted}
              className={`flex items-center justify-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-semibold transition ${wishlisted ? "border-primary bg-primary/10 text-primary" : "border-slate-300 text-secondary hover:border-primary"}`}
            >
              <Heart size={18} fill={wishlisted ? "currentColor" : "none"} />
              {wishlisted ? "Saved" : "Add to wishlist"}
            </button>
            </div>

            {feedback && (
              <div
                role={feedback.type === "error" ? "alert" : "status"}
                className={`mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border px-4 py-3 text-sm ${
                  feedback.type === "success"
                    ? "border-green-200 bg-green-50 text-success"
                    : "border-red-200 bg-red-50 text-danger"
                }`}
              >
                {feedback.type === "success" && <CheckCircle2 size={18} />}
                <span>{feedback.text}</span>
                {feedback.type === "success" && (
                  <Link to="/cart" className="font-semibold underline">
                    View cart
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <Reviews productId={id} onReviewPosted={refreshProduct} />
    </div>
  );
}