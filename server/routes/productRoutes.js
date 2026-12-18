const express = require('express');
const {
  getProducts, getCategories, getFacets, getProductById, suggestProducts, getRelatedProducts,
  createProduct, updateProduct, deleteProduct,
} = require('../controllers/productController');
const { getProductReviews, createReview } = require('../controllers/reviewController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getProducts);
router.get('/categories', getCategories);
router.get('/facets', getFacets);
router.get('/suggest', suggestProducts);
router.get('/:id', getProductById);
router.get('/:id/related', getRelatedProducts);
router.get('/:id/reviews', getProductReviews);
router.post('/:id/reviews', protect, createReview);

router.post('/', protect, admin, createProduct);
router.put('/:id', protect, admin, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

module.exports = router;
