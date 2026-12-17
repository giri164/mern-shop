const mongoose = require('mongoose');
const { ORDER_STATUS, PAYMENT_METHODS } = require('../utils/constants');

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    name: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    qty: { type: Number, required: true, min: 1 },
    variantSku: { type: String, trim: true, default: '' },
    variantName: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const statusHistorySchema = new mongoose.Schema(
  {
    status: { type: String, enum: Object.values(ORDER_STATUS), required: true },
    at: { type: Date, required: true },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: { type: [orderItemSchema], required: true },
    shippingAddress: {
      fullName: { type: String, default: '' },
      phone: { type: String, default: '' },
      address: { type: String, required: true },
      city: { type: String, required: true },
      postalCode: { type: String, required: true },
      country: { type: String, required: true },
    },
    itemsPrice: { type: Number, required: true },
    shippingPrice: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
    status: {
      type: String,
      enum: Object.values(ORDER_STATUS),
      default: ORDER_STATUS.PENDING_PAYMENT,
    },
    statusHistory: { type: [statusHistorySchema], default: [] }, // FR5: timeline
    payment: {
      method: { type: String, enum: PAYMENT_METHODS },
      transactionId: String,
      paidAt: Date,
      razorpayOrderId: String,
    },
    expiresAt: { type: Date, required: true }, // pay before this time
    discountPrice: { type: Number, default: 0, min: 0 },
    couponCode: { type: String, default: '', trim: true, uppercase: true },
  },
  { timestamps: true }
);

orderSchema.index({ user: 1, createdAt: -1 });     // fast "my orders"
orderSchema.index({ status: 1, expiresAt: 1 });    // fast "find expired unpaid orders"

module.exports = mongoose.model('Order', orderSchema);
