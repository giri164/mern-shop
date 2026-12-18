import { createContext, useCallback, useContext, useEffect, useState, useRef } from "react";
import api from "../api/axios";
import { useAuth } from "./AuthContext";
const Cart = createContext(null);
export const useCart = () => useContext(Cart);
export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("idle");
  const seq = useRef(0);
  const sync = useCallback(async (method = "get", suffix = "", data) => {
    const key = ++seq.current;
    const response = await api({ method, url: "/api/cart" + suffix, data });
    if (seq.current !== key) return [];
    const rows = response.data.items ?? response.data.cart?.items;
    if (!Array.isArray(rows)) throw new Error("Invalid cart");
    const nextItems = rows
      .filter((i) => i.product)
      .map((i) => ({
        id: i.product._id,
        product: i.product,
        quantity: i.qty ?? i.quantity,
        variantSku: i.variantSku || "",
        variantName: i.variantName || "",
      }));
    setItems(nextItems);
    setStatus("ready");
    return nextItems;
  }, []);
  const loadCart = useCallback(() => {
    setStatus("loading");
    return sync().catch((error) => {
      setStatus("error");
      throw error;
    });
  }, [sync]);
  useEffect(() => {
    seq.current++;
    setItems([]);
    if (user) loadCart();
  }, [user, loadCart]);
  const value = {
    items,
    status,
    loadCart,
    addToCart: (productId, qty, variantSku = "") => sync("post", "", { productId, qty, variantSku }),
    updateQuantity: (id, qty, variantSku = "") => sync("put", "/" + id, { qty, variantSku }),
    removeItem: (id, variantSku = "") => sync("delete", "/" + id + (variantSku ? "?variantSku=" + encodeURIComponent(variantSku) : "")),
    clearCart: () => sync("delete"),
  };
  return <Cart.Provider value={value}>{children}</Cart.Provider>;
}
