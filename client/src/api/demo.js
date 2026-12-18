import products from "./catalog.json";
try {
  const saved=JSON.parse(localStorage.getItem("shopnest_admin_products_v2"))
  if(Array.isArray(saved))products.splice(0,products.length,...saved)
} catch {
  localStorage.removeItem("shopnest_admin_products_v2")
}
let cart = products.length ? [{ product: products[0], qty: 1 }] : [];
let wishlist = [];
let recent = [];
const reviews = {};
let addresses = [];
let profile = null;
let pendingName = "";
const PIN_AREAS = { 11: ["New Delhi", "Delhi"], 40: ["Mumbai", "Maharashtra"], 56: ["Bengaluru", "Karnataka"], 60: ["Chennai", "Tamil Nadu"], 70: ["Kolkata", "West Bengal"], 50: ["Hyderabad", "Telangana"], 41: ["Pune", "Maharashtra"], 38: ["Ahmedabad", "Gujarat"], 30: ["Jaipur", "Rajasthan"], 22: ["Lucknow", "Uttar Pradesh"] };
const fail = (status, message, extra = {}) => {
  throw Object.assign(new Error(message), { response: { status, data: { message, ...extra } } });
};
const account = (email = "") => {
  const admin = String(email).trim().toLowerCase() === "admin@example.com";
  profile = profile && profile.email === String(email).trim().toLowerCase() ? profile : {
    _id: admin ? "demo-admin" : "demo",
    name: admin ? "Demo admin" : pendingName || "Demo shopper",
    email: String(email).trim().toLowerCase() || "shopper@example.com",
    phone: "",
    isAdmin: admin,
    emailVerified: true,
  };
  return profile;
};
const sortAddresses = () => [...addresses].sort((x, y) => Number(y.isDefault) - Number(x.isDefault));

function extra(config, resource, id, sub, body) {
  const method = config.method;
  if (resource === "auth") {
    if (id === "register") pendingName = String(body.name || "").trim();
    if (id === "register") return { needsVerification: true, email: String(body.email || "").toLowerCase(), resendIn: 30 };
    if (id === "resend-otp" || id === "forgot-password" || (id === "login-otp" && !sub)) return { message: "Code sent", resendIn: 30 };
    if (id === "verify-email" || id === "reset-password" || (id === "login-otp" && sub === "verify")) {
      if (body.code !== "123456") fail(400, "Incorrect code. In demo mode the code is 123456.");
      return account(body.email);
    }
    if (id === "login") return account(body.email);
    if (id === "me") return profile;
  }
  if (resource === "account") {
    if (id === "profile") return Object.assign(profile || account(), body);
    if (id === "password") {
      if ((body.newPassword || "").length < 8) fail(400, "Password must be 8 to 72 characters long");
      return { ...(profile || account()), message: "Password changed" };
    }
    if (id === "logout-all") return { message: "Signed out" };
    if (id === "addresses") {
      if (method === "post") {
        const address = { ...body, _id: "addr-" + Date.now(), country: "India" };
        if (address.isDefault || !addresses.length) addresses = addresses.map((x) => ({ ...x, isDefault: false }));
        if (!addresses.length) address.isDefault = true;
        addresses.push(address);
      } else if (method === "put" && sub) {
        if (body.isDefault) addresses = addresses.map((x) => ({ ...x, isDefault: false }));
        addresses = addresses.map((x) => (x._id === sub ? { ...x, ...body, _id: sub, isDefault: body.isDefault || x.isDefault } : x));
      } else if (method === "delete" && sub) {
        const wasDefault = addresses.find((x) => x._id === sub)?.isDefault;
        addresses = addresses.filter((x) => x._id !== sub);
        if (wasDefault && addresses[0]) addresses[0].isDefault = true;
      }
      return { addresses: sortAddresses() };
    }
  }
  if (resource === "pincode") {
    if (!/^[1-9][0-9]{5}$/.test(id || "")) fail(400, "Enter a valid 6-digit PIN code");
    const [city, state] = PIN_AREAS[id.slice(0, 2)] || ["", ""];
    const days = city ? 2 : 5;
    const date = new Date();
    date.setDate(date.getDate() + days);
    return { pincode: id, serviceable: true, verified: Boolean(city), city, state, estimatedDays: days, estimatedDate: date.toISOString(), codAvailable: true };
  }
  if (resource === "products" && id === "facets") {
    const scope = products.filter((p) => !config.params?.category || p.category === config.params.category);
    const counts = {};
    scope.forEach((p) => (counts[p.brand] = (counts[p.brand] || 0) + 1));
    return {
      brands: Object.entries(counts).sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0])).map(([name, count]) => ({ name, count })),
      minPrice: Math.min(...scope.map((p) => p.price)),
      maxPrice: Math.max(...scope.map((p) => p.price)),
    };
  }
  if (resource === "products" && id === "suggest") {
    const q = String(config.params?.q || "").toLowerCase();
    const list = products.filter((p) => [p.name, p.brand, p.category].some((v) => v.toLowerCase().includes(q)));
    const categories = [...new Set(products.map((p) => p.category))].filter((c) => c.toLowerCase().includes(q)).slice(0, 3);
    return { products: list.slice(0, 6), categories };
  }
  if (resource === "products" && sub === "related") {
    const product = products.find((p) => p._id === id);
    return { products: products.filter((p) => p._id !== id && p.category === product?.category).concat(products.filter((p) => p._id !== id && p.category !== product?.category)).slice(0, 8) };
  }
  return undefined;
}

export default async function demo(config) {
  const [, , resource, id, sub] = config.url.split("/");
  const body = JSON.parse(config.data || "{}");
  const { search = "", category, page = 1, limit = 8 } = config.params || {};
  const handled = extra(config, resource, id, sub, body);
  if (handled !== undefined) return { data: handled, config, status: 200, headers: {}, statusText: "OK" };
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
    const q = config.params || {};
    const brands = String(q.brand || "").split(",").filter(Boolean);
    const term = search.toLowerCase();
    const sorters = {
      priceAsc: (x, y) => x.price - y.price,
      priceDesc: (x, y) => y.price - x.price,
      rating: (x, y) => y.rating - x.rating || y.numReviews - x.numReviews,
      popularity: (x, y) => y.numReviews - x.numReviews || y.rating - x.rating,
      discount: (x, y) => (1 - y.price / (y.mrp || y.price)) - (1 - x.price / (x.mrp || x.price)),
      newest: (x, y) => Number(y._id) - Number(x._id),
    };
    const list = products.filter(
      (p) =>
        (!category || p.category === category) &&
        (!brands.length || brands.includes(p.brand)) &&
        (!q.tag || (p.tags || []).includes(q.tag)) &&
        (q.minPrice === undefined || p.price >= Number(q.minPrice)) &&
        (q.maxPrice === undefined || p.price <= Number(q.maxPrice)) &&
        (q.rating === undefined || p.rating >= Number(q.rating)) &&
        (q.inStock !== "true" || p.stock > 0) &&
        [p.name, p.brand, p.category, p.description].some((v) => v.toLowerCase().includes(term)),
    ).sort(sorters[q.sort] || sorters.newest);
    data = {
      products: list.slice((page - 1) * limit, page * limit),
      pages: Math.max(1, Math.ceil(list.length / limit)),
      total: list.length,
    };
  }
  if (!data)
    throw Object.assign(new Error("Not found"), { response: { status: 404 } });
  return { data, config, status: 200, headers: {}, statusText: "OK" };
}
