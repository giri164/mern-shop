const express = require('express');
const { getProducts, getCategories, getProductById } = require('../controllers/productController');
const { getProductReviews, createReview } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getProducts);
router.get('/categories', getCategories);
router.get('/:id', getProductById);

router.get('/:id/reviews', getProductReviews);
router.post('/:id/reviews', protect, createReview);

module.exports = router;
