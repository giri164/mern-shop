const express = require('express');
const {
  placeOrder, payOrder, createRazorpayOrder, verifyRazorpayPayment, cancelOrder, getMyOrders, getOrderById, getOrderTracking,
  getAllOrders, updateOrderStatus,
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/track/:id', getOrderTracking);

router.use(protect); // every order route needs login

router.post('/', placeOrder);
router.get('/', admin, getAllOrders);
router.get('/my', getMyOrders);            // must be BEFORE '/:id'
router.get('/:id', getOrderById);
router.post('/:id/pay', payOrder);
router.post('/:id/razorpay/create', createRazorpayOrder);
router.post('/:id/razorpay/verify', verifyRazorpayPayment);
router.post('/:id/cancel', cancelOrder);
router.put('/:id/status', admin, updateOrderStatus);

module.exports = router;
