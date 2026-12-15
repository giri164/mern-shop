import products from "./catalog.json";
try {
  const saved=JSON.parse(localStorage.getItem("shopnest_admin_products"))
  if(Array.isArray(saved))products.splice(0,products.length,...saved)
} catch {}
let cart = products.length ? [{ product: products[0], qty: 1 }] : [];
const reviews = {};
export default async function demo(config) {
  const [, , resource, id, sub] = config.url.split("/");
  const body = JSON.parse(config.data || "{}");
  const { search = "", category, page = 1, limit = 8 } = config.params || {};
  let data;
  if (resource === "auth" && id === "login" && body.email?.trim().toLowerCase() === "admin@example.com")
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
