import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Heart, Loader2, ShoppingBag, Star } from "lucide-react";
import api from "../api/axios";
import ProductImage from "./ProductImage";
import Tilt3D from "./Tilt3D";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { formatPrice, getErrorMessage, getProductImage, getProductStock } from "../utils/helpers";
import { compactCount, discountOf, productId } from "../utils/catalog";

const TAG_STYLES = {
  Bestseller: "bg-amber-300 text-amber-950",
  New: "bg-emerald-400 text-emerald-950",
  Trending: "bg-pink-500 text-white",
  Vegan: "bg-lime-300 text-lime-950",
  Limited: "bg-violet-700 text-white",
};

export default function ProductCard({ product: p, compact = false }) {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { notify } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [saved, setSaved] = useState(false);
  const [adding, setAdding] = useState(false);
  const id = productId(p);
  const url = "/product/" + id;
  const stock = getProductStock(p);
  const off = discountOf(p);
  const variantCount = p.variants?.length || 0;
  const tag = p.tags?.[0];
  const rating = Number(p.rating) || 0;

  function requireLogin() {
    if (user) return false;
    navigate("/login", { state: { from: location } });
    return true;
  }

  async function toggleWishlist() {
    if (requireLogin()) return;
    const next = !saved;
    setSaved(next);
    try {
      if (next) await api.post(`/api/wishlist/${id}`);
      else await api.delete(`/api/wishlist/${id}`);
      notify(next ? "Saved to your wishlist" : "Removed from your wishlist", next ? "success" : "info");
    } catch (err) {
      setSaved(!next);
      notify(getErrorMessage(err, "Couldn't update your wishlist."), "error");
    }
  }

  async function addToBag() {
    if (variantCount) {
      navigate(url);
      return;
    }
    if (requireLogin()) return;
    setAdding(true);
    try {
      await addToCart(id, 1);
      notify(`${p.name} added to your bag`);
    } catch (err) {
      notify(getErrorMessage(err, "Couldn't add this item."), "error");
    } finally {
      setAdding(false);
    }
  }

  return (
    <Tilt3D as="article" max={5} className="pcard group relative flex h-full flex-col overflow-hidden rounded-[22px]">
      <Link to={url} className="pcard-media relative block aspect-square overflow-hidden" tabIndex={-1} aria-hidden="true">
        <div className="tilt-pop h-full w-full p-6 transition duration-500 group-hover:scale-[1.06]">
          <ProductImage src={getProductImage(p)} alt={p.name} iconSize={80} />
        </div>
        {tag && (
          <span className={`absolute left-3 top-3 rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${TAG_STYLES[tag] || "bg-white text-secondary"}`}>
            {tag}
          </span>
        )}
        {stock > 0 && stock <= 5 && (
          <span className="absolute bottom-3 left-3 rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-bold text-rose-600">Only {stock} left</span>
        )}
        {stock <= 0 && <span className="absolute inset-x-0 bottom-0 bg-slate-900/75 py-1.5 text-center text-xs font-bold text-white">Out of stock</span>}
      </Link>
      <button
        type="button"
        onClick={toggleWishlist}
        aria-label={saved ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
        aria-pressed={saved}
        className="pcard-heart absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full"
      >
        <Heart size={17} className={saved ? "fill-pink-500 text-pink-500" : "text-slate-500"} />
      </button>

      <Link to={url} className="flex flex-1 flex-col px-4 pb-3 pt-3.5">
        <span className="truncate text-[11px] font-extrabold uppercase tracking-[0.14em] text-primary">{p.brand}</span>
        <h3 className={`mt-1 line-clamp-2 text-sm font-semibold leading-snug text-secondary group-hover:text-primary ${compact ? "min-h-10" : "min-h-10"}`}>{p.name}</h3>
        {variantCount > 0 && (
          <span className="mt-1 text-xs font-medium text-muted">
            {variantCount} {p.category === "Makeup" ? "shades" : p.category === "Fragrance" ? "sizes" : "options"}
          </span>
        )}
        <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
          <strong className="text-base font-extrabold text-secondary">{formatPrice(p.price)}</strong>
          {off > 0 && (
            <>
              <span className="text-xs text-slate-400 line-through">{formatPrice(p.mrp)}</span>
              <span className="text-xs font-extrabold text-emerald-600">{off}% off</span>
            </>
          )}
        </div>
        {rating > 0 && (
          <span className="mt-2 inline-flex w-fit items-center gap-1 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[11px] font-bold text-emerald-700">
            {rating.toFixed(1)} <Star size={10} className="fill-current" />
            <span className="font-medium text-slate-500">| {compactCount(p.numReviews)}</span>
          </span>
        )}
      </Link>

      <button
        type="button"
        onClick={addToBag}
        disabled={stock <= 0 || adding}
        className="pcard-cta mx-3 mb-3 flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold"
      >
        {adding ? <Loader2 size={16} className="animate-spin" /> : <ShoppingBag size={16} />}
        {stock <= 0 ? "Sold out" : variantCount ? (p.category === "Makeup" ? "Choose shade" : "Choose option") : "Add to Bag"}
      </button>
      <span className="tilt-glare" aria-hidden="true" />
    </Tilt3D>
  );
}
