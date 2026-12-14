const Product = require('../models/Product');
const { CATEGORIES } = require('../utils/constants');
const { escapeRegex, parsePagination } = require('../utils/helpers');


const LIST_FIELDS = { name: 1, brand: 1, price: 1, image: 1, category: 1, stock: 1, rating: 1, numReviews: 1 };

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

  let result;
  if (search) {
    
    result = await findPage(
      { ...baseFilter, $text: { $search: search } },
      { score: { $meta: 'textScore' } },
      { ...LIST_FIELDS, score: { $meta: 'textScore' } },
      page, limit
    );
    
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

module.exports = { getProducts, getCategories, getProductById };
