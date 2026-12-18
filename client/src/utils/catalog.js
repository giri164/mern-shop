export const art = (file) => import.meta.env.BASE_URL + "shopnest-products/beauty/" + file + ".svg";

export const CATEGORIES = [
  { name: "Makeup", image: art("velvet-matte-lipstick"), tint: "#fce7f3" },
  { name: "Skincare", image: art("vitamin-c-glow-serum"), tint: "#fef3c7" },
  { name: "Haircare", image: art("argan-repair-shampoo"), tint: "#ede9fe" },
  { name: "Fragrance", image: art("midnight-oud-eau-de-parfum"), tint: "#e0e7ff" },
  { name: "Bath & Body", image: art("shea-butter-body-lotion"), tint: "#dcfce7" },
  { name: "Men's Grooming", short: "Men", image: art("beard-growth-oil"), tint: "#e0f2fe" },
  { name: "Wellness", image: art("biotin-hair-gummies"), tint: "#ffedd5" },
  { name: "Mobiles", image: art("orbit-5g-smartphone"), tint: "#f1f5f9" },
  { name: "Laptops", image: art("aerobook-13-air"), tint: "#e2e8f0" },
  { name: "Audio", image: art("bassbeat-anc-headphones"), tint: "#f5f3ff" },
  { name: "Cameras", image: art("shutter-z30-vlog-camera"), tint: "#fae8ff" },
  { name: "Watches", image: art("pulse-round-pro"), tint: "#ecfeff" },
  { name: "Apparel", short: "Fashion", image: art("oversized-graphic-tee"), tint: "#fff1f2" },
  { name: "Shoes", image: art("court-classic-white-sneakers"), tint: "#f0fdf4" },
  { name: "Books", image: art("javascript-from-zero"), tint: "#fefce8" },
];

export const NAV_GROUPS = [
  { label: "Makeup", category: "Makeup" },
  { label: "Skin", category: "Skincare" },
  { label: "Hair", category: "Haircare" },
  { label: "Fragrance", category: "Fragrance" },
  { label: "Bath & Body", category: "Bath & Body" },
  { label: "Men", category: "Men's Grooming" },
  { label: "Wellness", category: "Wellness" },
  { label: "Mobiles", category: "Mobiles" },
  { label: "Laptops", category: "Laptops" },
  { label: "Audio", category: "Audio" },
  { label: "Cameras", category: "Cameras" },
  { label: "Watches", category: "Watches" },
  { label: "Fashion", category: "Apparel" },
  { label: "Shoes", category: "Shoes" },
  { label: "Books", category: "Books" },
];

export const PRICE_RANGES = [
  { label: "Under ₹500", min: "", max: "499" },
  { label: "₹500 – ₹999", min: "500", max: "999" },
  { label: "₹1,000 – ₹2,999", min: "1000", max: "2999" },
  { label: "₹3,000 – ₹9,999", min: "3000", max: "9999" },
  { label: "₹10,000 and above", min: "10000", max: "" },
];

export const TAGS = ["Bestseller", "New", "Trending", "Vegan", "Limited"];

export const SORTS = [
  { value: "popularity", label: "Popularity" },
  { value: "rating", label: "Customer rating" },
  { value: "priceAsc", label: "Price: low to high" },
  { value: "priceDesc", label: "Price: high to low" },
  { value: "newest", label: "New arrivals" },
];

export const discountOf = (p) => {
  const mrp = Number(p?.mrp) || 0;
  const price = Number(p?.price) || 0;
  return mrp > price && price > 0 ? Math.round(((mrp - price) / mrp) * 100) : 0;
};

export const compactCount = (n) => {
  const v = Number(n) || 0;
  if (v >= 100000) return (v / 100000).toFixed(1).replace(/\.0$/, "") + "L";
  if (v >= 1000) return (v / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  return String(v);
};

export const productId = (p) => p?._id ?? p?.id;
