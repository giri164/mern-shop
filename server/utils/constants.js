const CATEGORIES = ['Mobiles', 'Laptops', 'Cameras', 'Books', 'Watches', 'Apparel', 'Shoes'];

const ORDER_STATUS = Object.freeze({
  PENDING_PAYMENT: 'PENDING_PAYMENT',
  PAYMENT_FAILED: 'PAYMENT_FAILED',
  PROCESSING: 'PROCESSING',
  PAID: 'PAID',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
  EXPIRED: 'EXPIRED',
});

const PAYMENT_METHODS = ['RAZORPAY', 'CARD', 'UPI', 'NETBANKING'];
const PAYMENT_WINDOW_MINUTES = 15; // unpaid orders are cancelled after this
const FREE_SHIPPING_MIN = 500;     // ₹ — free shipping at or above this amount
const SHIPPING_FEE = 40;           // ₹

module.exports = {
  CATEGORIES, ORDER_STATUS, PAYMENT_METHODS,
  PAYMENT_WINDOW_MINUTES, FREE_SHIPPING_MIN, SHIPPING_FEE,
};
