const Product = require('../models/Product');
const { CATEGORIES } = require('../utils/constants');
const { escapeRegex, parsePagination } = require('../utils/helpers');

const LIST_FIELDS = { name: 1, brand: 1, price: 1, mrp: 1, tags: 1, image: 1, category: 1, stock: 1, rating: 1, numReviews: 1, 'variants.sku': 1 };

const findPage = async (filter, sort, projection, page, limit) => {
  const [products, total] = await Promise.all([
    Product.find(filter, projection)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit)
      .read('secondaryPreferred')
      .lean(),
    Product.countDocuments(filter).read('secondaryPreferred'),
  ]);
  return { products, page, pages: Math.max(1, Math.ceil(total / limit)), total };
};

const getProducts = async (req, res) => {
  const { page, limit } = parsePagination(req.query);
  const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
  const baseFilter = category ? { category } : {};
  const brands = typeof req.query.brand === 'string' ? req.query.brand.split(',').map((b) => b.trim()).filter(Boolean).slice(0, 20) : [];
  if (brands.length) baseFilter.brand = { $in: brands };
  const tag = typeof req.query.tag === 'string' ? req.query.tag.trim() : '';
  if (tag) baseFilter.tags = tag;

  const minPrice = req.query.minPrice !== undefined ? Number(req.query.minPrice) : null;
  const maxPrice = req.query.maxPrice !== undefined ? Number(req.query.maxPrice) : null;
  const minRating = req.query.rating !== undefined ? Number(req.query.rating) : null;
  if ((minPrice !== null && (!Number.isFinite(minPrice) || minPrice < 0)) ||
      (maxPrice !== null && (!Number.isFinite(maxPrice) || maxPrice < 0)) ||
      (minRating !== null && (!Number.isFinite(minRating) || minRating < 0 || minRating > 5))) {
    res.status(400);
    throw new Error('Invalid filter values');
  }
  if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
    res.status(400);
    throw new Error('Minimum price cannot exceed maximum price');
  }
  if (minPrice !== null || maxPrice !== null) {
    baseFilter.price = {};
    if (minPrice !== null) baseFilter.price.$gte = minPrice;
    if (maxPrice !== null) baseFilter.price.$lte = maxPrice;
  }
  if (minRating !== null) baseFilter.rating = { $gte: minRating };
  if (req.query.inStock === 'true') baseFilter.stock = { $gt: 0 };

  const sortOptions = {
    priceAsc: { price: 1, createdAt: -1 },
    priceDesc: { price: -1, createdAt: -1 },
    newest: { createdAt: -1 },
    rating: { rating: -1, numReviews: -1, createdAt: -1 },
    popularity: { numReviews: -1, rating: -1, createdAt: -1 },
  };
  const sort = sortOptions[req.query.sort] || sortOptions.newest;

  let result;
  if (search) {
    const escapedSearch = escapeRegex(search);
    const partialFilter = {
      ...baseFilter,
      $or: [
        { name: { $regex: escapedSearch, $options: 'i' } },
        { brand: { $regex: escapedSearch, $options: 'i' } },
        { description: { $regex: escapedSearch, $options: 'i' } },
        { category: { $regex: escapedSearch, $options: 'i' } },
      ],
    };
    result = await findPage(partialFilter, sort, LIST_FIELDS, page, limit);
  } else {
    result = await findPage(baseFilter, sort, LIST_FIELDS, page, limit);
  }

  res.set('Cache-Control', 'public, max-age=30');
  res.json(result);
};

const getFacets = async (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
  const match = category ? { category } : {};
  const [brands, range] = await Promise.all([
    Product.aggregate([{ $match: match }, { $group: { _id: '$brand', count: { $sum: 1 } } }, { $sort: { count: -1, _id: 1 } }, { $limit: 40 }]),
    Product.aggregate([{ $match: match }, { $group: { _id: null, min: { $min: '$price' }, max: { $max: '$price' } } }]),
  ]);
  res.set('Cache-Control', 'public, max-age=300');
  res.json({
    brands: brands.map((b) => ({ name: b._id, count: b.count })),
    minPrice: range[0]?.min ?? 0,
    maxPrice: range[0]?.max ?? 0,
  });
};

const getCategories = (req, res) => {
  res.set('Cache-Control', 'public, max-age=3600');
  res.json(CATEGORIES);
};

const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id).read('secondaryPreferred').lean();
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json(product);
};

const suggestProducts = async (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 60) : '';
  if (q.length < 2) return res.json({ products: [], categories: [] });
  const pattern = { $regex: escapeRegex(q), $options: 'i' };
  const products = await Product.find(
    { $or: [{ name: pattern }, { brand: pattern }, { category: pattern }] },
    { name: 1, brand: 1, price: 1, image: 1, category: 1 }
  ).sort({ numReviews: -1, rating: -1 }).limit(6).read('secondaryPreferred').lean();
  const categories = CATEGORIES.filter((c) => c.toLowerCase().includes(q.toLowerCase())).slice(0, 3);
  res.set('Cache-Control', 'public, max-age=60');
  res.json({ products, categories });
};

const getRelatedProducts = async (req, res) => {
  const product = await Product.findById(req.params.id, { category: 1, price: 1 }).lean();
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  const products = await Product.find(
    { _id: { $ne: product._id }, category: product.category },
    LIST_FIELDS
  ).sort({ rating: -1, numReviews: -1 }).limit(8).read('secondaryPreferred').lean();
  if (products.length < 4) {
    const more = await Product.find(
      { _id: { $nin: [product._id, ...products.map((p) => p._id)] }, price: { $gte: product.price * 0.4, $lte: product.price * 2.5 } },
      LIST_FIELDS
    ).sort({ rating: -1 }).limit(8 - products.length).lean();
    products.push(...more);
  }
  res.set('Cache-Control', 'public, max-age=300');
  res.json({ products });
};

const PRODUCT_FIELDS = ['name', 'brand', 'description', 'price', 'mrp', 'image', 'category', 'stock', 'variants', 'highlights', 'howToUse', 'ingredients', 'tags'];

const createProduct = async (req, res) => {
  const body = req.body || {};
  const data = Object.fromEntries(PRODUCT_FIELDS.map((f) => [f, body[f]]));
  if (data.variants) {
    if (!Array.isArray(data.variants)) { res.status(400); throw new Error('Variants must be an array'); }
    const skus = data.variants.map((v) => String(v.sku || '').trim());
    if (skus.some((sku) => !sku) || new Set(skus).size !== skus.length) {
      res.status(400); throw new Error('Each variant needs a unique SKU');
    }
    data.variants = data.variants.map((v) => ({
      sku: String(v.sku).trim(),
      name: String(v.name || ''),
      size: String(v.size || ''),
      color: String(v.color || ''),
      price: v.price === undefined || v.price === '' ? undefined : Number(v.price),
      stock: Number(v.stock),
    })).filter((v) => Number.isFinite(v.stock) && v.stock >= 0);
  }
  const product = await Product.create(data);
  res.status(201).json(product);
};

const updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  const body = req.body || {};
  PRODUCT_FIELDS.forEach((f) => {
    if (body[f] !== undefined) product[f] = body[f];
  });
  if (body.variants !== undefined) {
    if (!Array.isArray(body.variants)) { res.status(400); throw new Error('Variants must be an array'); }
    const skus = body.variants.map((v) => String(v.sku || '').trim());
    if (skus.some((sku) => !sku) || new Set(skus).size !== skus.length) {
      res.status(400); throw new Error('Each variant needs a unique SKU');
    }
  }
  res.json(await product.save());
};

const deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json({ message: 'Product deleted' });
};

module.exports = {
  getProducts, getCategories, getFacets, getProductById, suggestProducts, getRelatedProducts,
  createProduct, updateProduct, deleteProduct,
};
