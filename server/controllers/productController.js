const Product = require('../models/Product');
const { CATEGORIES } = require('../utils/constants');
const { escapeRegex, parsePagination } = require('../utils/helpers');

// Only the fields the product list needs (smaller response = faster)
const LIST_FIELDS = { name: 1, brand: 1, price: 1, image: 1, category: 1, stock: 1, rating: 1, numReviews: 1 };

// Runs one page of a product query.
// 'secondaryPreferred' = read from replica nodes when possible → stays available (CAP: AP for browsing)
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

// GET /api/products?search=&category=&page=&limit=   (FR1)
const getProducts = async (req, res) => {
  const { page, limit } = parsePagination(req.query);
  const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
  const baseFilter = category ? { category } : {};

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
    // 1) Full-word search using the text index, best matches first
    result = await findPage(
      { ...baseFilter, $text: { $search: search } },
      sort,
      { ...LIST_FIELDS, score: { $meta: 'textScore' } },
      page, limit
    );
    // 2) Nothing found? (e.g. user typed part of a word like "lapt") → partial match on the name
    if (result.total === 0) {
      result = await findPage(
        { ...baseFilter, name: { $regex: escapeRegex(search), $options: 'i' } },
        sort, LIST_FIELDS, page, limit
      );
    }
  } else {
    result = await findPage(baseFilter, sort, LIST_FIELDS, page, limit);
  }

  res.set('Cache-Control', 'public, max-age=30'); // browsers/CDN may cache for 30s
  res.json(result);
};

// GET /api/products/categories
const getCategories = (req, res) => {
  res.set('Cache-Control', 'public, max-age=3600');
  res.json(CATEGORIES);
};

// GET /api/products/:id   (FR2: description, image, available quantity = stock)
const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id).read('secondaryPreferred').lean();
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json(product);
};

const PRODUCT_FIELDS = ['name', 'brand', 'description', 'price', 'image', 'category', 'stock', 'variants'];

// POST /api/products  (admin)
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

// PUT /api/products/:id  (admin)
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

// DELETE /api/products/:id  (admin)
const deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json({ message: 'Product deleted' });
};

module.exports = {
  getProducts, getCategories, getProductById,
  createProduct, updateProduct, deleteProduct,
};
