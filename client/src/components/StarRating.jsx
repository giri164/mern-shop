export default function StarRating({ value = 0 }) {
  return <span className="text-amber-600">★ {Number(value).toFixed(1)}</span>;
}
