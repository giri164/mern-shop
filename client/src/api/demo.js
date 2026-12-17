import products from "./catalog.json";
try {
  const saved=JSON.parse(localStorage.getItem("shopnest_admin_products"))
  if(Array.isArray(saved))products.splice(0,products.length,...saved)
} catch {
  // Ignore stale or malformed demo admin data.
}
let cart = products.length ? [{ product: products[0], qty: 1 }] : [];
let wishlist = [];
let recent = [];
const reviews = {};
export default async function demo(config) {
  const [, , resource, id, sub] = config.url.split("/");
  const body = JSON.parse(config.data || "{}");
  const { search = "", category, page = 1, limit = 8 } = config.params || {};
  let data;
  if (resource === "admin" && id === "analytics") {
    data = {
      metrics: { totalSales: 0, totalOrders: 0, averageOrderValue: 0, totalCustomers: 0 },
      trend: [],
      topProducts: [],
      categories: [],
    };
  } else if (resource === "admin" && id === "inventory") {
    if (config.method === "put" && sub) {
      const product = products.find((p) => p._id === sub);
      if (product) product.stock = Number(body.stock);
    }
    data = { threshold: 5, lowStockCount: 0, outOfStockCount: 0, products: products.map((p) => ({ ...p, lowStock: p.stock <= 5, outOfStock: p.stock <= 0, variants: p.variants || [] })) };
  } else if (resource === "admin" && id === "customers") {
    data = { customers: [], page: 1, pages: 1, total: 0 };
  } else if (resource === "wishlist") {
    if (config.method === "post" && id) {
      const product = products.find((p) => p._id === id);
      if (product && !wishlist.some((p) => p._id === id)) wishlist.push(product);
    }
    if (config.method === "delete" && id) wishlist = wishlist.filter((p) => p._id !== id);
    data = { products: wishlist };
  } else if (resource === "recent") {
    if (id) {
      const product = products.find((p) => p._id === id);
      if (product) recent = [product, ...recent.filter((p) => p._id !== id)].slice(0, 12);
    }
    if (id === "sync") {
      const ids = body.productIds || [];
      recent = ids.map((productId) => products.find((p) => p._id === productId)).filter(Boolean);
    }
    data = { products: recent };
  } else if (resource === "coupons" && id === "validate") {
    const code = String(body.code || "").toUpperCase();
    if (code !== "WELCOME10") throw Object.assign(new Error("Coupon not found"), { response: { status: 404 } });
    const subtotal = Number(body.subtotal || 0);
    if (subtotal < 500) throw Object.assign(new Error("Minimum order value is ₹500"), { response: { status: 400 } });
    data = { code, type: "PERCENT", value: 10, discount: Math.min(subtotal * 0.1, 2000) };
  } else if (resource === "auth" && id === "login" && body.email?.trim().toLowerCase() === "admin@example.com")
    data = { name:"Demo admin", _id:"demo-admin", isAdmin:true }
  else if (resource === "auth") data = { name: "Demo shopper", _id: "demo" };
  else if (resource === "cart") {
    const key = id || body.productId;
    if (config.method === "delete")
      cart = id ? cart.filter((i) => i.product._id !== id) : [];
    else if (body.qty) {
      const product = products.find((p) => p._id === key);
      const old = cart.find((i) => i.product === product);
      const qty = body.qty + (config.method === "post" ? old?.qty || 0 : 0);
      if (!product || qty > product.stock) throw new Error("Not enough stock");
      if (old) old.qty = qty;
      else cart.push({ product, qty });
    }
    data = { items: cart };
  } else if (sub === "reviews") {
    const list = (reviews[id] ??= [
      {
        name: "Maya",
        comment: "Arrived on time and matches the description.",
        rating: 5,
      },
      { name: "Arun", comment: "Good value.", rating: 4 },
    ]);
    if (config.method === "post")
      list.unshift({ ...body, name: "Demo shopper" });
    data = { reviews: list };
  } else if (id) data = products.find((p) => p._id === id);
  else {
    const list = products.filter(
      (p) =>
        (!category || p.category === category) &&
        p.name.toLowerCase().includes(search.toLowerCase()),
    );
    data = {
      products: list.slice((page - 1) * limit, page * limit),
      pages: Math.ceil(list.length / limit),
    };
  }
  if (!data)
    throw Object.assign(new Error("Not found"), { response: { status: 404 } });
  return { data, config, status: 200, headers: {}, statusText: "OK" };
}
