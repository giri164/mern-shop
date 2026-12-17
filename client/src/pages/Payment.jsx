import QRCode from "../components/qr";
function DemoQR({order}) {
  const qr = new QRCode(0,1);
  qr.addData("ShopNest DEMO ONLY | No payment | Order "+order.id+" | INR "+Number(order.total).toFixed(2));
  qr.make();
  const n=qr.getModuleCount();
  let path="";
  for(let y=0;y<n;y++) for(let x=0;x<n;x++) if(qr.isDark(y,x))path+="M"+x+" "+y+"h1v1h-1z";
  return <svg className="mx-auto my-3 w-48 max-w-full" role="img" aria-label="Demo order QR code" viewBox={[-4,-4,n+8,n+8].join(" ")} shapeRendering="crispEdges">
    <rect x="-4" y="-4" width={n+8} height={n+8} fill="white"/>
    <path d={path} fill="#111827"/>
  </svg>
}
function RazorpayPaymentQR({order}) {
  const amount = Number(order.total).toFixed(2);
  const params = new URLSearchParams({
    pa: "chundurugiriven482796.rzp@rxairtel",
    pn: "CHUNDURU GIRI VENKATESWARA RAO",
    am: amount,
    cu: "INR",
    tn: `Payment for ShopNest order ${order.id}`,
  });
  const qr = new QRCode(0, 1);
  qr.addData(`upi://pay?${params.toString()}`);
  qr.make();
  const n = qr.getModuleCount();
  let path = "";
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (qr.isDark(y, x)) path += `M${x} ${y}h1v1h-1z`;
    }
  }
  return (
    <svg
      className="mx-auto mt-4 w-64 max-w-full"
      role="img"
      aria-label={`UPI payment QR for ${amount} rupees`}
      viewBox={`-4 -4 ${n + 8} ${n + 8}`}
      shapeRendering="crispEdges"
    >
      <rect x="-4" y="-4" width={n + 8} height={n + 8} fill="white"/>
      <path d={path} fill="#111827"/>
    </svg>
  );
}
import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { isCancel } from "axios";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  PackageX,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import {
  IS_DEMO,
  ORDER_STATUS,
  PAYMENT_WINDOW_MS,
  cancelOrder,
  createRazorpayOrder,
  getOrder,
  payOrder,
  verifyRazorpayPayment,
} from "../api/orders";
import Button, { buttonClasses } from "../components/Button";
import ConfirmDialog from "../components/ConfirmDialog";
import DemoBanner from "../components/DemoBanner";
import OrderItemsList from "../components/OrderItemsList";
import PriceSummary from "../components/PriceSummary";
import StateMessage from "../components/StateMessage";
import { useCart } from "../context/CartContext";
import useCountdown from "../hooks/useCountdown";
import { formatPrice, getErrorMessage } from "../utils/helpers";

const METHODS = [
  { id: "RAZORPAY", label: "Razorpay Secure Checkout", description: "UPI, cards, net banking and wallets", icon: ShieldCheck },
];

const PAYABLE = [ORDER_STATUS.PENDING_PAYMENT, ORDER_STATUS.PAYMENT_FAILED];
const CLOSED = [ORDER_STATUS.CANCELLED, ORDER_STATUS.EXPIRED];

function formatTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function PageShell({ children }) {
  return <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</div>;
}

export default function Payment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { loadCart } = useCart();

  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error | notfound
  const [retryCount, setRetryCount] = useState(0);

  const [review,setReview]=useState(false);
  const [method, setMethod] = useState("RAZORPAY");
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [paid, setPaid] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const [notice, setNotice] = useState(null); // { type: "error" | "success", text }

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  // a ref (not state) so two quick clicks can never both get through
  const payingRef = useRef(false);

  const remaining = useCountdown(order?.expiresAt);
  const payable = Boolean(order) && PAYABLE.includes(order.status);
  const expired = payable && remaining === 0;

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");

    getOrder(id, controller.signal)
      .then((found) => {
        setOrder(found);
        setStatus("ready");
      })
      .catch((err) => {
        if (isCancel(err)) return;
        setStatus(err.response?.status === 404 ? "notfound" : "error");
      });

    return () => controller.abort();
  }, [id, retryCount]);

  // When the timer runs out, ask the backend for the order again.
  // It should have cancelled it and released the reserved stock by now.
  useEffect(() => {
    if (!expired) return;
    getOrder(id)
      .then(setOrder)
      .catch(() => {});
  }, [expired, id]);

  // After a successful payment, show the success screen for a moment, then go to the order
  useEffect(() => {
    if (!paid) return;
    const timer = setTimeout(() => navigate(`/orders/${id}`, { replace: true }), 2000);
    return () => clearTimeout(timer);
  }, [paid, id, navigate]);

  async function handlePay() {
    if (payingRef.current || expired) return;
    payingRef.current = true;
    setProcessing(true);
    setNotice(null);

    try {
      if (!IS_DEMO) {
        if (!window.Razorpay) {
          await new Promise((resolve, reject) => {
            const script = document.querySelector('script[data-razorpay]');
            if (script) {
              script.addEventListener("load", resolve, { once: true });
              script.addEventListener("error", reject, { once: true });
              return;
            }
            const razorpayScript = document.createElement("script");
            razorpayScript.src = "https://checkout.razorpay.com/v1/checkout.js";
            razorpayScript.async = true;
            razorpayScript.dataset.razorpay = "true";
            razorpayScript.onload = resolve;
            razorpayScript.onerror = reject;
            document.body.appendChild(razorpayScript);
          });
        }

        const checkout = await createRazorpayOrder(id);
        await new Promise((resolve, reject) => {
          const razorpay = new window.Razorpay({
            key: checkout.keyId,
            amount: checkout.amount,
            currency: checkout.currency,
            name: "ShopNest",
            description: `Order ${order.id}`,
            order_id: checkout.razorpayOrderId,
            prefill: {
              name: order.shippingAddress?.fullName || "",
              contact: order.shippingAddress?.phone || "",
            },
            theme: { color: "#4f46e5" },
            handler: async (response) => {
              try {
                await verifyRazorpayPayment(id, response);
                resolve();
              } catch (error) {
                reject(error);
              }
            },
            modal: { ondismiss: () => reject(new Error("Payment cancelled in Razorpay.")) },
          });
          razorpay.on("payment.failed", (response) => {
            reject(new Error(response?.error?.description || "Razorpay payment failed."));
          });
          razorpay.open();
        });
        setPaid(true);
        return;
      }

      await payOrder(id, { method, simulateFailure });
      setPaid(true);
    } catch (err) {
      setHasFailed(true);
      setSimulateFailure(false); // so "Retry" doesn't fail again by itself
      setNotice({
        type: "error",
        text: getErrorMessage(err, "Something went wrong with the payment."),
      });
    } finally {
      payingRef.current = false;
      setProcessing(false);
    }
  }

  async function handleCancel() {
    setCancelling(true);
    try {
      await cancelOrder(id);
      setOrder((prev) => ({ ...prev, status: ORDER_STATUS.CANCELLED }));
      setNotice(null);
      Promise.resolve(loadCart({ silent: true })).catch(()=>{});
    } catch (err) {
      setNotice({ type: "error", text: getErrorMessage(err, "Couldn't cancel the order.") });
    } finally {
      setCancelling(false);
      setConfirmOpen(false);
    }
  }

  /* ---------- screens other than the payment form ---------- */

  if (status === "loading") {
    return (
      <PageShell>
        <div className="grid animate-pulse gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="h-28 rounded-xl bg-white shadow-card" />
            <div className="h-80 rounded-xl bg-white shadow-card" />
          </div>
          <div className="h-80 rounded-xl bg-white shadow-card" />
        </div>
      </PageShell>
    );
  }

  if (status === "error") {
    return (
      <PageShell>
        <StateMessage
          icon={AlertCircle}
          iconClassName="text-danger"
          title="Couldn't load this order"
          action={<Button onClick={() => setRetryCount((n) => n + 1)}>Try again</Button>}
        >
          Check your connection and give it another go.
        </StateMessage>
      </PageShell>
    );
  }

  if (status === "notfound") {
    return (
      <PageShell>
        <StateMessage
          icon={PackageX}
          title="Order not found"
          action={
            <Link to="/" className={buttonClasses()}>
              Back to Home
            </Link>
          }
        >
          We couldn't find this order. The link may be wrong.
        </StateMessage>
      </PageShell>
    );
  }

  if (paid) {
    return (
      <PageShell>
        <StateMessage
          icon={CheckCircle2}
          iconClassName="text-success"
          title="Payment successful"
          action={
            <Link to={`/orders/${id}`} className={buttonClasses()}>
              View order
            </Link>
          }
        >
          Thanks for your order. Taking you to the order details...
        </StateMessage>
      </PageShell>
    );
  }

  // already paid before opening this page (e.g. an old link)
  if (!payable && !CLOSED.includes(order.status)) {
    return <Navigate to={`/orders/${id}`} replace />;
  }

  if (CLOSED.includes(order.status)) {
    return (
      <PageShell>
        <StateMessage
          icon={XCircle}
          iconClassName="text-danger"
          title="This order was cancelled"
          action={
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/cart" className={buttonClasses()}>
                Back to Cart
              </Link>
              <Link to="/" className={buttonClasses({ variant: "secondary" })}>
                Continue Shopping
              </Link>
            </div>
          }
        >
          The payment wasn't completed, so the items we were holding for you have been released.
        </StateMessage>
      </PageShell>
    );
  }

  /* ---------- payment form ---------- */

  const lowTime = remaining <= 120;
  const progress = Math.min(100, (remaining * 1000 * 100) / PAYMENT_WINDOW_MS);

  return (
    <PageShell>
      <h1 className="mb-6 text-2xl font-bold text-secondary">Complete your payment</h1>
      <DemoBanner />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Timer */}
          <section
            className={`rounded-xl p-5 shadow-card sm:p-6 ${
              expired ? "bg-red-50" : lowTime ? "bg-amber-50" : "bg-white"
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Clock size={24} className={expired || lowTime ? "text-danger" : "text-primary"} />
                <div>
                  <p className="text-sm font-medium text-secondary">
                    {expired ? "Payment window closed" : "Time left to pay"}
                  </p>
                  <p className="text-xs text-slate-500">
                    {expired
                      ? "This order will be cancelled and your items released."
                      : "Your items are held until the timer ends."}
                  </p>
                </div>
              </div>
              <p
                className={`font-mono text-3xl font-bold tabular-nums ${
                  expired || lowTime ? "text-danger" : "text-secondary"
                }`}
                role="timer"
                aria-live="off"
              >
                {formatTime(remaining)}
              </p>
            </div>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full transition-all duration-1000 ease-linear ${
                  lowTime ? "bg-danger" : "bg-primary"
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </section>

          {/* Payment methods */}
          <section className="relative rounded-xl bg-white p-5 shadow-card sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-lg font-bold text-secondary">Choose a payment method</h2>
              <p className="text-sm text-slate-500">
                Amount to pay{" "}
                <span className="text-lg font-bold text-secondary">{formatPrice(order.total)}</span>
              </p>
            </div>

            {notice && (
              <div
                role={notice.type === "error" ? "alert" : "status"}
                className="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger"
              >
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold">Payment failed</p>
                  <p>
                    {notice.text}
                    {!expired && " Your order is still on hold, so you can try again."}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-5 space-y-3" role="radiogroup" aria-label="Payment method">
              {METHODS.map(({ id: methodId, label, description, icon: Icon }) => {
                const selected = method === methodId;
                return (
                  <label
                    key={methodId}
                    className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition ${
                      selected
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="method"
                      value={methodId}
                      checked={selected}
                      onChange={() => {setMethod(methodId);setReview(false)}}
                      disabled={processing || expired}
                      className="h-4 w-4 accent-primary"
                    />
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        selected ? "bg-primary text-white" : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <Icon size={20} />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-secondary">{label}</span>
                      <span className="block text-xs text-slate-500">{description}</span>
                    </span>
                  </label>
                );
              })}
            </div>

            <p className="mt-4 text-xs text-slate-500">
              {IS_DEMO
                ? "This demo does not connect to Razorpay and no money is charged."
                : "Payments are securely processed by Razorpay. You may pay with UPI, card, net banking or wallet."}
            </p>

            {review && !expired && (
              <section aria-live="polite" className="mt-5 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5 text-center">
                <h3 className="font-bold text-secondary">Razorpay Secure Checkout · {formatPrice(order.total)}</h3>
                {IS_DEMO ? (
                  <>
                    <DemoQR order={order}/>
                    <p className="text-sm text-slate-600">Demo preview only. No payment or transfer will occur.</p>
                  </>
                ) : (
                  <>
                    <RazorpayPaymentQR order={order}/>
                    <p className="mt-3 text-sm text-slate-600">
                      Scan with any UPI app to pay exactly <strong>{formatPrice(order.total)}</strong>, or use <strong>Open Razorpay</strong> to pay by UPI, card, net banking or wallet.
                    </p>
                  </>
                )}
              </section>
            )}
            {IS_DEMO && (
              <label className="mt-5 flex w-fit cursor-pointer items-center gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={simulateFailure}
                  onChange={(e) => setSimulateFailure(e.target.checked)}
                  disabled={processing || expired}
                  className="h-4 w-4 rounded accent-primary"
                />
                Simulate a payment failure
              </label>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={() => review ? handlePay() : setReview(true)}
                loading={processing}
                loadingText="Processing payment..."
                disabled={expired}
                className="sm:min-w-48"
              >
                {!review
                  ? (IS_DEMO ? "Review payment" : "Pay securely")
                  : hasFailed
                    ? (IS_DEMO ? "Retry demo payment" : "Retry Razorpay")
                    : (IS_DEMO ? "Confirm demo payment" : "Open Razorpay")}
              </Button>
              <Button
                variant="secondary"
                onClick={() => setConfirmOpen(true)}
                disabled={processing || expired}
              >
                Cancel order
              </Button>
            </div>

            {processing && (
              <div
                role="status"
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-xl bg-white/85"
              >
                <Loader2 size={36} className="animate-spin text-primary" />
                <p className="font-semibold text-secondary">Processing your payment</p>
                <p className="text-sm text-slate-500">Please don't refresh or go back.</p>
              </div>
            )}
          </section>
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-xl bg-white p-6 shadow-card lg:sticky lg:top-24">
          <h2 className="text-lg font-bold text-secondary">Order summary</h2>
          <p className="mt-1 break-all text-xs text-slate-500">Order ID: {order.id}</p>

          <div className="mt-5 max-h-72 overflow-y-auto pr-1">
            <OrderItemsList items={order.items} />
          </div>

          <div className="mt-5 border-t border-slate-100 pt-5">
            <PriceSummary
              subtotal={order.subtotal}
              shipping={order.shipping}
              total={order.total}
              totalLabel="Total payable"
            />
          </div>
        </aside>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Cancel this order?"
        message="Your order will be cancelled and the items we're holding for you will be released."
        confirmText="Yes, cancel order"
        cancelText="Keep order"
        loading={cancelling}
        onConfirm={handleCancel}
        onCancel={() => setConfirmOpen(false)}
      />
    </PageShell>
  );
}