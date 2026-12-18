import { createContext, useContext, useState } from "react";

const ToastContext = createContext(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
}

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  function notify(message, type = "success") {
    setToast({ message, type, id: Date.now() });
  }

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      {toast && (
        <button
          type="button"
          onClick={() => setToast(null)}
          className={`fixed bottom-5 right-5 z-[100] max-w-sm rounded-xl px-4 py-3 text-sm font-bold text-white shadow-lg ${
            toast.type === "error" ? "bg-danger" : toast.type === "info" ? "bg-slate-700" : "bg-emerald-600"
          }`}
          role="status"
        >
          {toast.message}
        </button>
      )}
    </ToastContext.Provider>
  );
}
