const express = require('express');
const {
  placeOrder, payOrder, cancelOrder, getMyOrders, getOrderById, getAllOrders, updateOrderStatus,
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect); // every order route needs login

router.post('/', placeOrder);
router.get('/', admin, getAllOrders);
router.get('/my', getMyOrders);            // must be BEFORE '/:id'
router.get('/:id', getOrderById);
router.post('/:id/pay', payOrder);
router.post('/:id/cancel', cancelOrder);
router.put('/:id/status', admin, updateOrderStatus);

module.exports = router;
