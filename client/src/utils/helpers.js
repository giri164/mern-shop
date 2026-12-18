import { productPhoto } from "./productPhotos";
export const formatPrice = (n) =>
  "₹" + Number(n).toLocaleString("en-IN");

export const FREE_SHIPPING_MIN = 500;

export const LOW_STOCK_LIMIT = 5;

export const getProductStock = (p) =>
  Number(p.stock ?? p.countInStock ?? 0);

export const getProductImage = productPhoto;

export const getShipping = (n) =>
  n && n < FREE_SHIPPING_MIN ? 40 : 0;

export const getErrorMessage = (e, fallback) =>
  e.response?.data?.message ||
  fallback ||
  e.message ||
  "Something went wrong";

export function getCartTotals(items) {
  const totalItems = items.reduce(
    (sum, item) => sum + Number(item.quantity),
    0
  );

  const subtotal = items.reduce(
    (sum, item) =>
      sum + Number(item.product.price) * Number(item.quantity),
    0
  );

  const shipping = getShipping(subtotal);

  const grandTotal = subtotal + shipping;

  return {
    totalItems,
    subtotal,
    shipping,
    grandTotal,
  };
}

export function getItemIssue(product, quantity, variantSku = "") {
  if (!product) {
    return {
      blocking: true,
      text: "Product unavailable.",
    };
  }

  const variant = variantSku
    ? product.variants?.find((item) => item.sku === variantSku)
    : null;
  const stock = variant ? Number(variant.stock || 0) : getProductStock(product);

  if (stock <= 0) {
    return {
      blocking: true,
      text: "Out of stock.",
    };
  }

  if (quantity > stock) {
    return {
      blocking: true,
      text: `Only ${stock} items available.`,
    };
  }

  if (!Number.isInteger(Number(quantity)) || quantity < 1) {
    return {
      blocking: true,
      text: "Invalid quantity.",
    };
  }

  if (stock <= LOW_STOCK_LIMIT) {
    return {
      blocking: false,
      text: `Only ${stock} left in stock.`,
    };
  }

  return null;
}