export default function Notice({ children, type = "error" }) {
  if (!children) return null;
  const styles = type === "success"
    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
    : "border-red-200 bg-red-50 text-danger";
  return (
    <div role={type === "success" ? "status" : "alert"} className={`rounded-xl border px-4 py-3 text-sm ${styles}`}>
      {children}
    </div>
  );
}
