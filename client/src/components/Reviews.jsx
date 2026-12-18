import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Loader2, Star } from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../utils/helpers";
import { compactCount } from "../utils/catalog";
import StarRating from "./StarRating";

function breakdownOf(rows) {
  return [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    value: rows.length
      ? rows.filter((row) => Math.round(row.rating) === rating).length / rows.length
      : 0,
  }));
}

export default function Reviews({ productId, onReviewPosted, rating = 0, reviewCount = 0 }) {
  const { user } = useAuth();
  const location = useLocation();
  const [rows, setRows] = useState([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [stars, setStars] = useState(5);
  const path = `/api/products/${productId}/reviews`;

  useEffect(() => {
    let active = true;
    api.get(path)
      .then(({ data }) => active && setRows(data.reviews ?? data))
      .catch(() => active && setMessage("Reviews are unavailable right now."));
    return () => {
      active = false;
    };
  }, [path, refresh]);

  const breakdown = useMemo(() => breakdownOf(rows), [rows]);

  async function submit(event) {
    event.preventEvent?.();
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setMessage("");
    try {
      await api.post(path, { rating: stars, comment: form.elements.comment.value.trim() });
      form.reset();
      setStars(5);
      setRefresh((value) => value + 1);
      onReviewPosted?.();
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="reviews" className="detail-card mt-8 scroll-mt-36 rounded-[28px] p-6 sm:p-8">
      <h2 className="text-xl font-black text-secondary">Ratings &amp; reviews</h2>
      <div className="mt-5 grid gap-8 md:grid-cols-[240px_1fr]">
        <div>
          <div className="flex items-end gap-2">
            <span className="text-5xl font-black text-secondary">{Number(rating).toFixed(1)}</span>
            <Star size={28} className="mb-2 fill-amber-400 text-amber-400" />
          </div>
          <p className="mt-1 text-sm text-muted">
            {compactCount(reviewCount)} ratings
            {rows.length ? ` - ${rows.length} written review${rows.length > 1 ? "s" : ""}` : ""}
          </p>
          {rows.length > 0 && (
            <div className="mt-4 space-y-2">
              {breakdown.map(({ rating: starsCount, value }) => (
                <div key={starsCount} className="flex items-center gap-2 text-xs font-bold text-secondary">
                  <span className="w-6">{starsCount}&#9733;</span>
                  <span className="rating-bar h-2 flex-1 overflow-hidden rounded-full">
                    <span style={{ width: `${Math.round(value * 100)}%` }} />
                  </span>
                  <span className="w-9 text-right text-muted">{Math.round(value * 100)}%</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          {user ? (
            <form onSubmit={submit} className="rounded-2xl border border-violet-100 bg-violet-50/50 p-4">
              <p className="text-sm font-bold text-secondary">Write a review</p>
              <div className="mt-2 flex gap-1" role="radiogroup" aria-label="Your rating">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={stars === value}
                    aria-label={`${value} star${value > 1 ? "s" : ""}`}
                    onClick={() => setStars(value)}
                    className="p-0.5"
                  >
                    <Star size={24} className={value <= stars ? "fill-amber-400 text-amber-400" : "text-slate-300"} />
                  </button>
                ))}
              </div>
              <textarea name="comment" required rows={2} maxLength={1000} placeholder="What did you like or dislike?" aria-label="Your review" className="mt-3 w-full rounded-xl border border-violet-100 bg-white p-3 text-sm" />
              <button disabled={busy} className="mt-2 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-white disabled:opacity-60">
                {busy && <Loader2 size={15} className="animate-spin" />} Post review
              </button>
            </form>
          ) : (
            <p className="rounded-2xl bg-violet-50/70 p-4 text-sm text-muted">
              <Link to="/login" state={{ from: location }} className="font-bold text-primary hover:underline">Log in</Link> to rate and review this product.
            </p>
          )}

          {message && <p className="mt-3 text-sm text-danger" role="alert">{message}</p>}

          <ul className="mt-5 divide-y divide-violet-100">
            {rows.map((row, index) => (
              <li key={row._id || index} className="py-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-1.5 py-0.5 text-[11px] font-extrabold text-white">
                    {row.rating} <Star size={10} className="fill-current" />
                  </span>
                  <strong className="text-sm text-secondary">{row.name}</strong>
                  {row.createdAt && (
                    <span className="text-[11px] text-muted">
                      {new Date(row.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{row.comment}</p>
              </li>
            ))}
            {!rows.length && !message && (
              <li className="py-4 text-sm text-muted">No written reviews yet. Be the first to share your thoughts.</li>
            )}
          </ul>
        </div>
      </div>
      <span className="sr-only"><StarRating value={rating} /></span>
    </section>
  );
}
