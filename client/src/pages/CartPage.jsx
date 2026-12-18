import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, Loader2, ShoppingCart, Trash2 } from "lucide-react";
import ProductImage from "../components/ProductImage";
import QuantitySelector from "../components/QuantitySelector";
import StateMessage from "../components/StateMessage";
import { useCart } from "../context/CartContext";
import {
  FREE_SHIPPING_MIN,
  LOW_STOCK_LIMIT,
  formatPrice,
  getErrorMessage,
  getProductImage,
  getProductStock,
  getShipping,
} from "../utils/helpers";

// Returns a warning for an item if there's something wrong with its stock.
// "blocking" ones stop the user from going to checkout.
function getItemIssue(product, quantity) {
  const stock = getProductStock(product);
  if (stock <= 0) {
    return { blocking: true, text: "Out of stock. Remove it to continue to checkout." };
  }
  if (quantity > stock) {
    return { blocking: true, text: `Only ${stock} available. Reduce the quantity to continue.` };
  }
  if (stock <= LOW_STOCK_LIMIT) {
    return { blocking: false, text: `Only ${stock} left in stock.` };
  }
  return null;
}

function CartSkeleton() {
  return (
    <div className="grid animate-pulse gap-8 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex gap-4 rounded-xl bg-white p-5 shadow-card">
            <div className="h-28 w-28 rounded-xl bg-slate-200" />
            <div className="flex-1 space-y-3">
              <div className="h-4 w-1/4 rounded bg-slate-200" />
              <div className="h-5 w-2/3 rounded bg-slate-200" />
              <div className="h-9 w-32 rounded bg-slate-200" />
            </div>
          </div>
        ))}
      </div>
      <div className="h-64 rounded-xl bg-white shadow-card" />
    </div>
  );
}

export default function Cart() {
  const { items, status, loadCart, updateQuantity, removeItem, clearCart } = useCart();

  const [busyId, setBusyId] = useState(null); // product id being changed, or "all"
  const [actionError, setActionError] = useState("");

  async function runAction(busyKey, action) {
    setBusyId(busyKey);
    setActionError("");
    try {
      await action();
    } catch (err) {
      setActionError(getErrorMessage(err, "Couldn't update your cart. Please try again."));
    } finally {
      setBusyId(null);
    }
  }

  function handleClearCart() {
    if (window.confirm("Remove everything from your cart?")) {
      runAction("all", clearCart);
    }
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);
  const shipping = getShipping(subtotal);
  const grandTotal = subtotal + shipping;
  const hasBlockingIssue = items.some((item) => getItemIssue(item.product, item.quantity)?.blocking);

  let content;

  if (status === "loading" || status === "idle") {
    content = <CartSkeleton />;
  } else if (status === "error") {
    content = (
      <StateMessage
        icon={AlertCircle}
        iconClassName="text-danger"
        title="Couldn't load your cart"
        action={
          <button
            type="button"
            onClick={() => loadCart()}
            className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            Try again
          </button>
        }
      >
        Check your connection and give it another go.
      </StateMessage>
    );
  } else if (items.length === 0) {
    content = (
      <StateMessage
        icon={ShoppingCart}
        title="Your cart is empty"
        action={
          <Link
            to="/"
            className="inline-block rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            Start shopping
          </Link>
        }
      >
        Looks like you haven't added anything yet.
      </StateMessage>
    );
  } else {
    content = (
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2">
          {actionError && (
            <p role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger">
              {actionError}
            </p>
          )}

          <ul className="space-y-4">
            {items.map(({ id, product, quantity, variantSku, variantName }) => {
              const issue = getItemIssue(product, quantity, variantSku);
              const variant = variantSku ? product.variants?.find((item) => item.sku === variantSku) : null;
              const stock = variant ? Number(variant.stock || 0) : getProductStock(product);
              const busy = busyId === id || busyId === "all";

              return (
                <li
                  key={id}
                  className={`flex gap-4 rounded-xl bg-white p-4 shadow-card transition sm:p-5 ${
                    busy ? "opacity-60" : ""
                  }`}
                >
                  <Link
                    to={`/product/${id}`}
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-28 sm:w-28"
                  >
                    <ProductImage src={getProductImage(product)} alt={product.name} iconSize={28} />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-500">{product.brand}</p>
                        <Link
                          to={`/product/${id}`}
                          className="line-clamp-2 font-semibold leading-snug text-secondary hover:text-primary"
                        >
                          {product.name}
                        </Link>
                        {variantName && <p className="mt-1 text-xs font-medium text-primary">{variantName}</p>}
                        <p className="mt-1 text-sm text-slate-500">{formatPrice(product.price)} each</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => runAction(id, () => removeItem(id, variantSku))}
                        disabled={busy}
                        aria-label={`Remove ${product.name}`}
                        className="rounded-xl p-2 text-slate-400 transition hover:bg-red-50 hover:text-danger disabled:cursor-not-allowed"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    {issue && (
                      <p
                        className={`mt-2 text-sm font-medium ${
                          issue.blocking ? "text-danger" : "text-amber-600"
                        }`}
                      >
                        {issue.text}
                      </p>
                    )}

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                      <QuantitySelector
                        value={quantity}
                        max={stock}
                        disabled={busy}
                        onChange={(next) => runAction(id, () => updateQuantity(id, next, variantSku))}
                      />
                      <p className="text-sm text-slate-500">
                        Subtotal{" "}
                        <span className="text-base font-bold text-secondary">
                          {formatPrice(Number(product.price) * quantity)}
                        </span>
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-xl bg-white p-6 shadow-card lg:sticky lg:top-24">
          <h2 className="text-lg font-bold text-secondary">Order summary</h2>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">Total items</dt>
              <dd className="font-medium">{totalItems}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Subtotal</dt>
              <dd className="font-medium">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Shipping</dt>
              <dd className={`font-medium ${shipping === 0 ? "text-success" : ""}`}>
                {shipping === 0 ? "Free" : formatPrice(shipping)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-slate-100 pt-4 text-base">
              <dt className="font-semibold text-secondary">Grand total</dt>
              <dd className="font-bold text-secondary">{formatPrice(grandTotal)}</dd>
            </div>
          </dl>

          {shipping > 0 && (
            <p className="mt-4 rounded-xl bg-primary/10 px-3 py-2 text-xs text-primary">
              Add {formatPrice(FREE_SHIPPING_MIN - subtotal)} more to get free shipping.
            </p>
          )}

          {hasBlockingIssue && (
            <p className="mt-4 text-sm text-danger">
              Fix the items marked above before you check out.
            </p>
          )}

          {hasBlockingIssue ? (
            <button
              type="button"
              disabled
              className="mt-5 w-full cursor-not-allowed rounded-xl bg-slate-300 px-4 py-3 text-sm font-semibold text-white"
            >
              Proceed to Checkout
            </button>
          ) : (
            <Link
              to="/checkout"
              className="mt-5 block rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-primary-dark"
            >
              Proceed to Checkout
            </Link>
          )}

          <Link
            to="/"
            className="mt-3 block rounded-xl border border-slate-300 px-4 py-3 text-center text-sm font-semibold text-ink transition hover:border-primary hover:text-primary"
          >
            Continue Shopping
          </Link>
        </aside>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-secondary">
          Shopping Cart
          {status === "ready" && items.length > 0 && (
            <span className="ml-2 text-base font-medium text-slate-500">
              ({totalItems} {totalItems === 1 ? "item" : "items"})
            </span>
          )}
        </h1>

        {status === "ready" && items.length > 0 && (
          <button
            type="button"
            onClick={handleClearCart}
            disabled={busyId !== null}
            className="flex items-center gap-1.5 text-sm font-medium text-danger transition hover:underline disabled:opacity-50"
          >
            {busyId === "all" ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
            Clear cart
          </button>
        )}
      </div>

      {content}
    </div>
  );
}