export default function Pagination({ page, totalPages, onChange }) {
  return totalPages > 1 ? (
    <nav aria-label="Pagination" className="flex gap-4 items-center justify-center mt-8 text-primary">
      <button type="button" className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:cursor-not-allowed" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Previous
      </button>
      <span className="text-sm font-medium text-slate-600" aria-live="polite">{page} / {totalPages}</span>
      <button type="button" className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:cursor-not-allowed" disabled={page >= totalPages} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </nav>
  ) : null;
}
