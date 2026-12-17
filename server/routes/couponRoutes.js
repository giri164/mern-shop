const express = require('express');
const rateLimit = require('express-rate-limit');
const { protect, admin } = require('../middleware/authMiddleware');
const { validateCoupon, listCoupons, createCoupon } = require('../controllers/couponController');

const router = express.Router();
const couponLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many coupon attempts, please try again later' },
});
router.post('/validate', protect, couponLimiter, validateCoupon);
router.get('/', protect, admin, listCoupons);
router.post('/', protect, admin, createCoupon);

module.exports = router;
