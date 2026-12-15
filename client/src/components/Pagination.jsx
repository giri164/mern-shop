export default function Pagination({ page, totalPages, onChange }) {
  return totalPages > 1 ? (
    <div className="flex gap-6 justify-center mt-8 text-primary">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Previous
      </button>
      {page} / {totalPages}
      <button disabled={page >= totalPages} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </div>
  ) : null;
}
