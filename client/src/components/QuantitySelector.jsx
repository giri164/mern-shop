export default function QuantitySelector({ value, max, onChange, disabled }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200">
      <button
        aria-label="Decrease"
        className="p-2"
        disabled={disabled || value <= 1 || !max}
        onClick={() => onChange(Math.min(max, value - 1))}
      >
        −
      </button>
      {value}
      <button
        aria-label="Increase"
        className="p-2"
        disabled={disabled || value >= max}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );
}
