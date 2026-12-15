const Order = require('../models/Order');
const { cancelAndRestock } = require('../services/orderService');
const { ORDER_STATUS } = require('../utils/constants');

const releaseExpiredOrders = async () => {
  const expired = await Order.find({
    status: ORDER_STATUS.PENDING_PAYMENT,
    expiresAt: { $lt: new Date() },
  }).select('_id').limit(100).lean();

  for (const order of expired) {
    const cancelled = await cancelAndRestock(order._id, [ORDER_STATUS.PENDING_PAYMENT]);
    if (cancelled) console.log(`Expired order ${order._id} cancelled, stock released`);
  }
};

// Runs every minute. Safe even with many server copies running:
// cancelAndRestock only succeeds once per order.
const startExpiredOrderJob = () => {
  setInterval(() => {
    releaseExpiredOrders().catch((err) => console.error('Expired-order job failed:', err.message));
  }, 60 * 1000);
};

module.exports = { releaseExpiredOrders, startExpiredOrderJob };
