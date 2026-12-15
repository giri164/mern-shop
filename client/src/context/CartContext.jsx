import { createContext, useContext, useEffect, useState, useRef } from "react";
import api from "../api/axios";
import { useAuth } from "./AuthContext";
const Cart = createContext(null);
export const useCart = () => useContext(Cart);
export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("idle");
  const seq = useRef(0);
  async function sync(method = "get", suffix = "", data) {
    const key = ++seq.current;
    const response = await api({ method, url: "/api/cart" + suffix, data });
    if (seq.current !== key) return;
    const rows = response.data.items ?? response.data.cart?.items;
    if (!Array.isArray(rows))
      return method === "get"
        ? Promise.reject(new Error("Invalid cart"))
        : sync();
    setItems(
      rows
        .filter((i) => i.product)
        .map((i) => ({
          id: i.product._id,
          product: i.product,
          quantity: i.qty ?? i.quantity,
        })),
    );
    setStatus("ready");
  }
  function loadCart() {
    setStatus("loading");
    sync().catch(() => setStatus("error"));
  }
  useEffect(() => {
    setItems([]);
    if (user) loadCart();
    return () => {
      seq.current++;
    };
  }, [user]);
  const value = {
    items,
    status,
    loadCart,
    addToCart: (productId, qty) => sync("post", "", { productId, qty }),
    updateQuantity: (id, qty) => sync("put", "/" + id, { qty }),
    removeItem: (id) => sync("delete", "/" + id),
    clearCart: () => sync("delete"),
  };
  return <Cart.Provider value={value}>{children}</Cart.Provider>;
}
