import { useEffect, useState } from "react";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import ProductImage from "../components/ProductImage";
import StateMessage from "../components/StateMessage";
import { useCart } from "../context/CartContext";
import { formatPrice, getErrorMessage, getProductImage, getProductStock } from "../utils/helpers";

export default function WishlistPage() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");

  async function load() {
    setStatus("loading");
    setError("");
    try {
      const { data } = await api.get("/api/wishlist");
      setProducts(data.products || []);
      setStatus("ready");
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't load your wishlist."));
      setStatus("error");
    }
  }

  useEffect(() => { load(); }, []);

  async function remove(id) {
    setBusy(id);
    try {
      const { data } = await api.delete(`/api/wishlist/${id}`);
      setProducts(data.products || []);
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't remove this product."));
    } finally {
      setBusy("");
    }
  }

  async function moveToCart(product) {
    setBusy(product._id);
    try {
      await addToCart(product._id, 1);
      await remove(product._id);
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't move this product to your cart."));
    } finally {
      setBusy("");
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-3xl font-bold text-secondary">My wishlist</h1>
      {error && <p role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger">{error}</p>}
      {status === "loading" && <div className="grid animate-pulse gap-5 sm:grid-cols-2 lg:grid-cols-4">{[1,2,3,4].map(n => <div key={n} className="h-72 rounded-xl bg-white shadow-card"/>)}</div>}
      {status === "error" && <StateMessage icon={Heart} title="Couldn't load your wishlist" action={<button type="button" onClick={load} className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white">Try again</button>}/>}
      {status === "ready" && products.length === 0 && (
        <StateMessage icon={Heart} title="Your wishlist is empty" action={<Link to="/" className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white">Browse products</Link>}>Save products you want to come back to.</StateMessage>
      )}
      {status === "ready" && products.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map(product => {
            const stock = getProductStock(product);
            return (
              <article key={product._id} className="overflow-hidden rounded-xl bg-white shadow-card">
                <Link to={`/product/${product._id}`} className="block aspect-square">
                  <ProductImage src={getProductImage(product)} alt={product.name} iconSize={64}/>
                </Link>
                <div className="p-4">
                  <Link to={`/product/${product._id}`} className="font-semibold text-secondary hover:text-primary">{product.name}</Link>
                  <p className="mt-1 font-bold">{formatPrice(product.price)}</p>
                  <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
                    <button type="button" disabled={stock <= 0 || busy === product._id} onClick={() => moveToCart(product)} className="flex items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2.5 text-sm font-semibold text-white disabled:bg-slate-300">
                      <ShoppingCart size={16}/> {stock <= 0 ? "Unavailable" : "Move to cart"}
                    </button>
                    <button type="button" aria-label={`Remove ${product.name} from wishlist`} disabled={busy === product._id} onClick={() => remove(product._id)} className="rounded-xl border border-slate-200 p-2.5 text-danger">
                      <Trash2 size={18}/>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
