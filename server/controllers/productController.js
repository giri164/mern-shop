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

  let result;
  if (search) {
    // 1) Full-word search using the text index, best matches first
    result = await findPage(
      { ...baseFilter, $text: { $search: search } },
      { score: { $meta: 'textScore' } },
      { ...LIST_FIELDS, score: { $meta: 'textScore' } },
      page, limit
    );
    // 2) Nothing found? (e.g. user typed part of a word like "lapt") → partial match on the name
    if (result.total === 0) {
      result = await findPage(
        { ...baseFilter, name: { $regex: escapeRegex(search), $options: 'i' } },
        { createdAt: -1 }, LIST_FIELDS, page, limit
      );
    }
  } else {
    result = await findPage(baseFilter, { createdAt: -1 }, LIST_FIELDS, page, limit);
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

const PRODUCT_FIELDS = ['name', 'brand', 'description', 'price', 'image', 'category', 'stock'];

// POST /api/products  (admin)
const createProduct = async (req, res) => {
  const body = req.body || {};
  const data = Object.fromEntries(PRODUCT_FIELDS.map((f) => [f, body[f]]));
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
