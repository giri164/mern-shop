import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { trackOrder } from "../api/orders";
import { getErrorMessage } from "../utils/helpers";

const statusLabel = (status) =>
  String(status || "").replaceAll("_", " ");

export default function TrackOrder() {
  const { id: routeId } = useParams();
  const navigate = useNavigate();
  const [orderId, setOrderId] = useState(routeId || "");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!routeId) return;

    const controller = new AbortController();
    setLoading(true);
    setError("");
    setOrder(null);
    trackOrder(routeId, controller.signal)
      .then((data) => { setOrder(data); setLoading(false); })
      .catch((err) => {
        if (err.name !== "CanceledError") {
          setError(getErrorMessage(err, "Order not found."));
        }
        setLoading(false);
      });

    return () => controller.abort();
  }, [routeId]);

  function handleSubmit(e) {
    e.preventDefault();
    const id = orderId.trim();
    if (!id) {
      setError("Enter your order ID.");
      return;
    }
    setError("");
    navigate(`/track-order/${encodeURIComponent(id)}`);
  }

  const history =
    order?.statusHistory?.length > 0
      ? order.statusHistory
      : order
      ? [{ status: order.status, at: order.createdAt }]
      : [];

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-3xl font-bold">Track your order</h1>
      <p className="mt-2 text-slate-500">
        Enter your order ID to view its current status.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          placeholder="Order ID"
          aria-label="Order ID"
          className="flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-primary"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-primary px-5 py-3 font-semibold text-white hover:bg-primary-dark disabled:opacity-50"
        >
          Track
        </button>
      </form>

      {error && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-red-700">
          {error}
        </p>
      )}

      {loading && (
        <div role="status" className="mt-5 animate-pulse rounded-xl bg-white p-6 shadow-card">
          <div className="h-5 w-1/3 rounded bg-slate-200"/>
          <div className="mt-5 h-24 rounded bg-slate-100"/>
        </div>
      )}

      {order && (
        <section className="mt-6 rounded-xl bg-white p-6 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm text-slate-500">Order ID</p>
              <p className="font-semibold">#{order.id}</p>
            </div>
            <strong className="rounded-full bg-indigo-50 px-4 py-2 text-primary">
              {statusLabel(order.status)}
            </strong>
          </div>

          <ol className="mt-6 space-y-5">
            {history.map((entry, index) => (
              <li key={`${entry.status}-${entry.at}-${index}`} className="flex gap-3">
                <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-primary" />
                <div>
                  <p className="font-semibold">{statusLabel(entry.status)}</p>
                  {entry.at && (
                    <p className="text-sm text-slate-500">
                      {new Date(entry.at).toLocaleString("en-IN")}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
    </main>
  );
}
