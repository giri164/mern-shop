const CATEGORIES = [
  'Makeup', 'Skincare', 'Haircare', 'Fragrance', 'Bath & Body', "Men's Grooming", 'Wellness',
  'Mobiles', 'Laptops', 'Audio', 'Cameras', 'Watches', 'Apparel', 'Shoes', 'Books',
];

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

const PAYMENT_METHODS = ['RAZORPAY', 'CARD', 'UPI', 'NETBANKING', 'COD'];
const COD_MAX_AMOUNT = Number(process.env.COD_MAX_AMOUNT || 10000);
const PAYMENT_WINDOW_MINUTES = 15;
const FREE_SHIPPING_MIN = 500;
const SHIPPING_FEE = 40;

module.exports = {
  CATEGORIES, ORDER_STATUS, PAYMENT_METHODS,
  PAYMENT_WINDOW_MINUTES, FREE_SHIPPING_MIN, SHIPPING_FEE, COD_MAX_AMOUNT,
};
