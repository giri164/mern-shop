import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../utils/helpers";
import StarRating from "./StarRating";
export default function Reviews({ productId, onReviewPosted }) {
  const { user } = useAuth();
  const [rows, setRows] = useState([]),
    [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false),
    [refresh, setRefresh] = useState(0);
  const path = "/api/products/" + productId + "/reviews";
  useEffect(() => {
    let active = true;
    setRows([]);
    setMessage("");
    api
      .get(path)
      .then(({ data }) => {
        if (active) setRows(data.reviews ?? data);
      })
      .catch(() => {
        if (active) setMessage("Reviews unavailable");
      });
    return () => {
      active = false;
    };
  }, [path, refresh]);
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    try {
      await api.post(path, {
        rating: Number(form.elements.rating.value),
        comment: form.elements.comment.value.trim(),
      });
      form.reset();
      setRefresh((x) => x + 1);
      onReviewPosted();
    } catch (e) {
      setMessage(getErrorMessage(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <section id="reviews" className="my-8 p-6 bg-white rounded-xl">
      <div><h2 className="font-bold text-xl">Customer reviews</h2>
      {rows.map((r, i) => (
        <p key={r._id || i} className="my-3">
          <b>{r.name}</b> <StarRating value={r.rating} /> {r.comment}
        </p>
      ))}
      <p role="status">{message}</p></div>
      {user && (
        <form onSubmit={submit} className="flex gap-3 flex-wrap mt-5">
          <h2 className="text-xl font-bold">Write a review</h2><select aria-label="Rating" name="rating">
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
          <textarea rows={3} aria-label="Your review"
            className="border rounded p-2"
            placeholder="Your review"
            name="comment"
            required
          />
          <button disabled={busy} className="ms-primary">
            Post review
          </button>
        </form>
      )}
    </section>
  );
}
