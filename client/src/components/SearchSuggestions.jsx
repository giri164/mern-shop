import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function SearchSuggestions({ query, open, onPick }) {
  const [suggestions, setSuggestions] = useState({ query: "", products: [], categories: [] });

  useEffect(() => {
    const term = query.trim();
    if (!open || term.length < 2) {
      return;
    }
    const controller = new AbortController();
    api.get("/api/products/suggest", { params: { q: term }, signal: controller.signal })
      .then(({ data }) => setSuggestions({ query: term, products: data.products || [], categories: data.categories || [] }))
      .catch(() => setSuggestions({ query: term, products: [], categories: [] }));
    return () => controller.abort();
  }, [query, open]);

  if (!open || suggestions.query !== query.trim() || (!suggestions.products?.length && !suggestions.categories?.length)) return null;
  return (
    <div className="absolute left-0 right-0 top-full z-50 mt-2 rounded-xl bg-white p-2 text-slate-900 shadow-xl">
      {suggestions.categories?.map((category) => (
        <Link key={category} to={`/?category=${encodeURIComponent(category)}`} onClick={onPick} className="block rounded-lg px-3 py-2 text-sm hover:bg-violet-50">{category}</Link>
      ))}
      {suggestions.products?.map((product) => (
        <Link key={product._id || product.id} to={`/product/${product._id || product.id}`} onClick={onPick} className="block rounded-lg px-3 py-2 text-sm hover:bg-violet-50">{product.name}</Link>
      ))}
    </div>
  );
}
