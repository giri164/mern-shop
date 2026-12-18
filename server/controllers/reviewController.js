const Review = require('../models/Review');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { ORDER_STATUS } = require('../utils/constants');
const { parsePagination } = require('../utils/helpers');

// GET /api/products/:id/reviews?page=
const getProductReviews = async (req, res) => {
  const { page, limit } = parsePagination(req.query, 10, 50);
  const filter = { product: req.params.id };

  const [reviews, total] = await Promise.all([
    Review.find(filter, { name: 1, rating: 1, comment: 1, createdAt: 1 })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .read('secondaryPreferred')
      .lean(),
    Review.countDocuments(filter).read('secondaryPreferred'),
  ]);

  res.json({ reviews, page, pages: Math.max(1, Math.ceil(total / limit)), total });
};

// POST /api/products/:id/reviews   body: { rating, comment }
const createReview = async (req, res) => {
  const { rating, comment } = req.body || {};
  const stars = Number(rating);

  if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
    res.status(400);
    throw new Error('Rating must be a whole number from 1 to 5');
  }
  if (typeof comment !== 'string' || !comment.trim()) {
    res.status(400);
    throw new Error('Comment is required');
  }
  if (comment.trim().length > 1000) {
    res.status(400);
    throw new Error('Comment is too long');
  }

  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Only real buyers can review
  const purchased = await Order.exists({
    user: req.user._id,
    'items.product': product._id,
    status: { $in: [ORDER_STATUS.PAID, ORDER_STATUS.SHIPPED, ORDER_STATUS.DELIVERED] },
  });
  if (!purchased) {
    res.status(403);
    throw new Error('You can only review products you have bought');
  }

  const already = await Review.exists({ product: product._id, user: req.user._id });
  if (already) {
    res.status(400);
    throw new Error('You have already reviewed this product');
  }

  const review = await Review.create({
    product: product._id,
    user: req.user._id,
    name: req.user.name,
    rating: stars,
    comment: comment.trim(),
  });
  await Review.recalcProductRating(product._id);

  res.status(201).json(review);
};

module.exports = { getProductReviews, createReview };
