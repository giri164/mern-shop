import { useState } from "react";
export default function FormField({
  id,
  label,
  error,
  type = "text",
  ...props
}) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <div className="flex border border-slate-300 rounded-xl mt-1 focus-within:ring-2 ring-primary">
        <input
          {...props}
          id={id}
          name={id}
          type={show ? "text" : type}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="p-3 flex-1 outline-none"
        />
        {type === "password" && (
          <button
            type="button"
            className="px-3 text-sm text-primary"
            onClick={() => setShow(!show)}
            aria-label={`${show ? "Hide" : "Show"} ${label.toLowerCase()}`}
          >
            {show ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {error && (
        <small id={`${id}-error`} role="alert" className="mt-1 block text-danger">
          {error}
        </small>
      )}
    </div>
  );
}
