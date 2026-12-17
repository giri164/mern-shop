import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, ShoppingCart } from "lucide-react";
import { createOrder } from "../api/orders";
import api from "../api/axios";
import Button, { buttonClasses } from "../components/Button";
import DemoBanner from "../components/DemoBanner";
import FormField from "../components/FormField";
import OrderItemsList from "../components/OrderItemsList";
import PriceSummary from "../components/PriceSummary";
import StateMessage from "../components/StateMessage";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import {
  FREE_SHIPPING_MIN,
  formatPrice,
  getCartTotals,
  getErrorMessage,
  getItemIssue,
  getProductImage,
} from "../utils/helpers";
import {
  validateName,
  validatePhone,
  validatePostalCode,
  validateRequired,
} from "../utils/validators";

const ADDRESS_KEY = "shopnest_address";

function readSavedAddress() {
  try {
    return JSON.parse(localStorage.getItem(ADDRESS_KEY)) ?? {};
  } catch {
    return {};
  }
}

function CheckoutSkeleton() {
  return (
    <div className="grid animate-pulse gap-8 lg:grid-cols-3">
      <div className="h-96 rounded-xl bg-white shadow-card lg:col-span-2" />
      <div className="h-80 rounded-xl bg-white shadow-card" />
    </div>
  );
}

export default function Checkout() {
  const { user } = useAuth();
  const { items, status, loadCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState(() => ({
    fullName: user?.name ?? "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "India",
    ...readSavedAddress(), // last used address, if there is one
  }));
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponStatus, setCouponStatus] = useState("");

  // coming from the cart page: make sure the stock info is fresh
  useEffect(() => {
    if (status === "ready") loadCart({ silent: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setSubmitError("");
  }

  function validateForm() {
    return {
      fullName: validateName(form.fullName),
      phone: validatePhone(form.phone),
      address: validateRequired("Street address", form.address, 5),
      city: validateRequired("City", form.city, 2),
      postalCode: validatePostalCode(form.postalCode, form.country),
      country: validateRequired("Country", form.country, 2),
    };
  }

  async function applyCoupon(subtotal) {
    if (!couponCode.trim()) {
      setCouponStatus("Enter a coupon code.");
      return;
    }
    setCouponStatus("validating");
    try {
      const { data } = await api.post("/api/coupons/validate", {
        code: couponCode,
        subtotal,
      });
      setCouponCode(data.code);
      setDiscount(Number(data.discount));
      setCouponStatus(`Coupon applied: ${formatPrice(data.discount)} off`);
    } catch (err) {
      setDiscount(0);
      setCouponStatus(getErrorMessage(err, "Coupon could not be applied."));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (submitting) return;

    const newErrors = validateForm();
    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      // check stock again with fresh data right before placing the order
      const latest = (await loadCart({ silent: true })) ?? items;

      if (latest.length === 0) {
        setSubmitError("Your cart is empty.");
        return;
      }
      if (latest.some((item) => getItemIssue(item.product, item.quantity, item.variantSku)?.blocking)) {
        setSubmitError(
          "Some items are out of stock or above the available quantity. Update your cart and try again."
        );
        return;
      }

      const shippingAddress = {
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        postalCode: form.postalCode.trim(),
        country: form.country.trim(),
      };

      const order = await createOrder({ shippingAddress, items: latest, couponCode: discount > 0 ? couponCode : "" });

      localStorage.setItem(ADDRESS_KEY, JSON.stringify(shippingAddress));
      navigate(`/pay/${order.id}`);
      loadCart({ silent: true }); // the backend may have emptied the cart, so refresh the count
    } catch (err) {
      setSubmitError(getErrorMessage(err, "Couldn't place your order. Please try again."));
    } finally {
      setSubmitting(false);
    }
  }

  const header = (
    <h1 className="mb-6 text-2xl font-bold text-secondary">Checkout</h1>
  );

  if (status === "loading" || status === "idle") {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {header}
        <CheckoutSkeleton />
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {header}
        <StateMessage
          icon={AlertCircle}
          iconClassName="text-danger"
          title="Couldn't load your cart"
          action={<Button onClick={() => loadCart()}>Try again</Button>}
        >
          We need your cart to set up the order. Check your connection and try again.
        </StateMessage>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {header}
        <StateMessage
          icon={ShoppingCart}
          title="Your cart is empty"
          action={
            <Link to="/" className={buttonClasses()}>
              Start shopping
            </Link>
          }
        >
          Add something to your cart before checking out.
        </StateMessage>
      </div>
    );
  }

  const { totalItems, subtotal, shipping, grandTotal } = getCartTotals(items);
  const totalAfterDiscount = Math.max(0, grandTotal - discount);

  const summaryItems = items.map(({ id, product, quantity, variantSku, variantName }) => ({
    id,
    name: product.name,
    image: getProductImage(product),
    quantity,
    price: Number(product.price),
    variantName,
    issue: getItemIssue(product, quantity, variantSku),
  }));
  const hasBlockingIssue = summaryItems.some((item) => item.issue?.blocking);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {header}
      <DemoBanner />

      <form onSubmit={handleSubmit} noValidate className="grid gap-8 lg:grid-cols-3">
        {/* Address */}
        <section className="h-fit rounded-xl bg-white p-5 shadow-card sm:p-8 lg:col-span-2">
          <h2 className="text-lg font-bold text-secondary">Delivery address</h2>
          <p className="mt-1 text-sm text-slate-500">Where should we send your order?</p>

          {submitError && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger"
            >
              {submitError}{" "}
              {/stock|available|cart/i.test(submitError) && (
                <Link to="/cart" className="font-semibold underline">
                  Review your cart
                </Link>
              )}
            </div>
          )}

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <FormField
              label="Full name"
              id="fullName"
              autoComplete="name"
              placeholder="Name of the person receiving the order"
              value={form.fullName}
              onChange={handleChange}
              error={errors.fullName}
            />
            <FormField
              label="Phone number"
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="10-digit mobile number"
              value={form.phone}
              onChange={handleChange}
              error={errors.phone}
            />
            <div className="sm:col-span-2">
              <FormField
                label="Street address"
                id="address"
                autoComplete="street-address"
                placeholder="House no., building, street, area"
                value={form.address}
                onChange={handleChange}
                error={errors.address}
              />
            </div>
            <FormField
              label="City"
              id="city"
              autoComplete="address-level2"
              value={form.city}
              onChange={handleChange}
              error={errors.city}
            />
            <FormField
              label="Postal code"
              id="postalCode"
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder="6-digit PIN code"
              value={form.postalCode}
              onChange={handleChange}
              error={errors.postalCode}
            />
            <div className="sm:col-span-2">
              <FormField
                label="Country"
                id="country"
                autoComplete="country-name"
                value={form.country}
                onChange={handleChange}
                error={errors.country}
              />
            </div>
          </div>
        </section>

        {/* Summary */}
        <aside className="h-fit rounded-xl bg-white p-6 shadow-card lg:sticky lg:top-24">
          <h2 className="text-lg font-bold text-secondary">
            Order summary{" "}
            <span className="text-sm font-medium text-slate-500">
              ({totalItems} {totalItems === 1 ? "item" : "items"})
            </span>
          </h2>

          <div className="mt-5 max-h-72 overflow-y-auto pr-1">
            <OrderItemsList items={summaryItems} />
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4">
            <label htmlFor="couponCode" className="text-sm font-semibold">Coupon code</label>
            <div className="mt-2 flex gap-2">
              <input
                id="couponCode"
                value={couponCode}
                onChange={(e) => { setCouponCode(e.target.value.toUpperCase()); setDiscount(0); setCouponStatus(""); }}
                placeholder="Enter code"
                className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-2.5 text-sm uppercase"
              />
              <Button type="button" variant="secondary" onClick={() => applyCoupon(subtotal)} loading={couponStatus === "validating"}>
                Apply
              </Button>
            </div>
            {couponStatus && couponStatus !== "validating" && (
              <p role={couponStatus.toLowerCase().includes("applied") ? "status" : "alert"} className={`mt-2 text-xs ${couponStatus.toLowerCase().includes("applied") ? "text-success" : "text-danger"}`}>{couponStatus}</p>
            )}
          </div>

          <div className="mt-5 border-t border-slate-100 pt-5">
            <PriceSummary subtotal={subtotal} shipping={shipping} discount={discount} couponCode={couponCode} total={totalAfterDiscount} />
          </div>

          {shipping > 0 && (
            <p className="mt-4 rounded-xl bg-primary/10 px-3 py-2 text-xs text-primary">
              Add {formatPrice(FREE_SHIPPING_MIN - subtotal)} more to get free shipping.
            </p>
          )}

          {hasBlockingIssue && (
            <p className="mt-4 text-sm text-danger">
              Some items have stock problems. Go back to your cart to fix them.
            </p>
          )}

          <Button
            type="submit"
            fullWidth
            className="mt-5"
            loading={submitting}
            loadingText="Placing order..."
            disabled={hasBlockingIssue}
          >
            Place Order
          </Button>
          <Link to="/cart" className={`${buttonClasses({ variant: "secondary", fullWidth: true })} mt-3`}>
            Back to Cart
          </Link>

          <p className="mt-4 text-center text-xs text-slate-500">
            Your items are held for 15 minutes after you place the order.
          </p>
        </aside>
      </form>
    </div>
  );
}