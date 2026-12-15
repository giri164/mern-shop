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
          className="p-3 flex-1 outline-none"
        />
        {type === "password" && (
          <button
            type="button"
            className="px-3 text-sm text-primary"
            onClick={() => setShow(!show)}
          >
            {show ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {error && (
        <small role="alert" className="text-danger">
          {error}
        </small>
      )}
    </div>
  );
}
