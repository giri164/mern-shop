const mongoose = require('mongoose');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { ORDER_STATUS } = require('../utils/constants');

// Strong consistency settings for every order transaction (CAP: CP for orders)
const TXN_OPTIONS = {
  readConcern: { level: 'snapshot' },
  writeConcern: { w: 'majority' },
};

// Cancel an order and give its stock back, all-or-nothing.
// Only works if the order is currently in one of allowedStatuses.
const cancelAndRestock = async (orderId, allowedStatuses) => {
  const session = await mongoose.startSession();
  let cancelled = null;
  try {
    await session.withTransaction(async () => {
      cancelled = await Order.findOneAndUpdate(
        { _id: orderId, status: { $in: allowedStatuses } },
        {
          $set: { status: ORDER_STATUS.CANCELLED },
          $push: { statusHistory: { status: ORDER_STATUS.CANCELLED, at: new Date() } },
        },
        { returnDocument: 'after', session }
      );
      if (!cancelled) return; // status already changed, nothing to do

      for (const item of cancelled.items) {
        if (item.variantSku) {
          await Product.updateOne(
            { _id: item.product, 'variants.sku': item.variantSku },
            { $inc: { 'variants.$.stock': item.qty } },
            { session }
          );
        } else {
          await Product.updateOne({ _id: item.product }, { $inc: { stock: item.qty } }, { session });
        }
      }
    }, TXN_OPTIONS);
  } finally {
    await session.endSession();
  }
  return cancelled;
};

module.exports = { TXN_OPTIONS, cancelAndRestock };
