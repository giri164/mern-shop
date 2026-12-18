import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import { preview } from "./api/axios";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { ToastProvider } from "./context/ToastContext";
import App from "./App";
import "./index.css";
const Router = preview ? HashRouter : BrowserRouter;
createRoot(document.getElementById("root")).render(
  <Router>
    <AuthProvider>
      <ToastProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </ToastProvider>
    </AuthProvider>
  </Router>,
);
