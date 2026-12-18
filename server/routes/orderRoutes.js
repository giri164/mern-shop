const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  placeOrder, payOrder, createRazorpayOrder, verifyRazorpayPayment, cancelOrder, getMyOrders, getOrderById, getOrderTracking,
  getAllOrders, updateOrderStatus,
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

const paymentLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many payment attempts, please try again later' },
});

router.get('/track/:id', getOrderTracking);

router.use(protect); // every order route needs login

router.post('/', placeOrder);
router.get('/', admin, getAllOrders);
router.get('/my', getMyOrders);            // must be BEFORE '/:id'
router.get('/:id', getOrderById);
router.post('/:id/pay', paymentLimiter, payOrder);
router.post('/:id/razorpay/create', paymentLimiter, createRazorpayOrder);
router.post('/:id/razorpay/verify', paymentLimiter, verifyRazorpayPayment);
router.post('/:id/cancel', cancelOrder);
router.put('/:id/status', admin, updateOrderStatus);

module.exports = router;
