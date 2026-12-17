const crypto = require('crypto');
const mongoose = require('mongoose');
const Razorpay = require('razorpay');
const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const { TXN_OPTIONS, cancelAndRestock } = require('../services/orderService');
const {
  ORDER_STATUS, PAYMENT_METHODS, PAYMENT_WINDOW_MINUTES, FREE_SHIPPING_MIN, SHIPPING_FEE,
} = require('../utils/constants');
const { round2, parsePagination } = require('../utils/helpers');

const { PENDING_PAYMENT, PAID, SHIPPED, DELIVERED } = ORDER_STATUS;

const assertOwnerOrAdmin = (order, user, res) => {
  if (!user.isAdmin && !order.user.equals(user._id)) {
    res.status(403);
    throw new Error('You can only access your own orders');
  }
};

const getRazorpay = () => {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    throw new Error('Razorpay is not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to the server environment.');
  }
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
};

// POST /api/orders/:id/razorpay/create
const createRazorpayOrder = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  if (!order.user.equals(req.user._id)) {
    res.status(403);
    throw new Error('You can only pay for your own orders');
  }
  if (order.status !== PENDING_PAYMENT) {
    res.status(400);
    throw new Error(`Order is already ${order.status}`);
  }
  if (order.expiresAt <= new Date()) {
    res.status(400);
    throw new Error('Payment time expired. Please place a new order.');
  }

  const razorpay = getRazorpay();
  const razorpayOrder = await razorpay.orders.create({
    amount: Math.round(order.totalPrice * 100),
    currency: 'INR',
    receipt: `order_${order._id}`,
    notes: { orderId: String(order._id), userId: String(req.user._id) },
  });

  res.json({
    keyId: process.env.RAZORPAY_KEY_ID,
    razorpayOrderId: razorpayOrder.id,
    amount: razorpayOrder.amount,
    currency: razorpayOrder.currency,
  });
};

// POST /api/orders/:id/razorpay/verify
const verifyRazorpayPayment = async (req, res) => {
  const { razorpay_payment_id: paymentId, razorpay_order_id: razorpayOrderId, razorpay_signature: signature } = req.body || {};
  if (!paymentId || !razorpayOrderId || !signature) {
    res.status(400);
    throw new Error('Missing Razorpay payment details');
  }
  if (!process.env.RAZORPAY_KEY_SECRET) {
    res.status(500);
    throw new Error('Razorpay is not configured');
  }

  const expectedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpayOrderId}|${paymentId}`)
    .digest('hex');
  if (Buffer.from(expectedSignature).length !== Buffer.from(signature).length ||
      !crypto.timingSafeEqual(Buffer.from(expectedSignature), Buffer.from(signature))) {
    res.status(400);
    throw new Error('Razorpay payment verification failed');
  }

  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  if (!order.user.equals(req.user._id)) {
    res.status(403);
    throw new Error('You can only pay for your own orders');
  }

  const paid = await Order.findOneAndUpdate(
    { _id: order._id, status: PENDING_PAYMENT, expiresAt: { $gt: new Date() } },
    {
      $set: { status: PAID, payment: { method: 'RAZORPAY', transactionId: paymentId, paidAt: new Date() } },
      $push: { statusHistory: { status: PAID, at: new Date() } },
    },
    { returnDocument: 'after' }
  );
  if (!paid) {
    res.status(409);
    throw new Error('Order was already paid, cancelled or expired.');
  }
  res.json(paid);
};

// POST /api/orders   body: { shippingAddress: { address, city, postalCode, country } }
// Checkout: turns the cart into an order and RESERVES the stock.   (FR4, FR6)
const placeOrder = async (req, res) => {
  const addr = (req.body || {}).shippingAddress || {};
  const fields = ['fullName', 'phone', 'address', 'city', 'postalCode', 'country'];
  if (fields.some((f) => typeof addr[f] !== 'string' || !addr[f].trim())) {
    res.status(400);
    throw new Error('Full shipping address is required (address, city, postalCode, country)');
  }
  const shippingAddress = Object.fromEntries(fields.map((f) => [f, addr[f].trim()]));

  const session = await mongoose.startSession();
  let order;
  try {
    // Everything inside happens all-or-nothing.
    // If two users buy the last item at the same time, MongoDB detects the
    // conflict, retries, and only ONE of them gets it.
    await session.withTransaction(async () => {
      const cart = await Cart.findOne({ user: req.user._id }).session(session);
      if (!cart || cart.items.length === 0) {
        res.status(400);
        throw new Error('Cart is empty');
      }

      const items = [];
      let itemsPrice = 0;

      for (const item of cart.items) {
        // ATOMIC: only reduce stock if enough is left. Stock can never go below 0.
        const product = await Product.findOneAndUpdate(
          { _id: item.product, stock: { $gte: item.qty } },
          { $inc: { stock: -item.qty } },
          { returnDocument: 'after', session }
        );

        if (!product) {
          const current = await Product.findById(item.product).session(session);
          res.status(409);
          throw new Error(current
            ? `Only ${current.stock} left of ${current.name}. Please update your cart.`
            : 'A product in your cart is no longer available');
        }

        // Price comes from the DATABASE, never from the frontend
        items.push({ product: product._id, name: product.name, image: product.image, price: product.price, qty: item.qty });
        itemsPrice += product.price * item.qty;
      }

      itemsPrice = round2(itemsPrice);
      const shippingPrice = itemsPrice >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;

      [order] = await Order.create([{
        user: req.user._id,
        items,
        shippingAddress,
        itemsPrice,
        shippingPrice,
        totalPrice: round2(itemsPrice + shippingPrice),
        status: PENDING_PAYMENT,
        statusHistory: [{ status: PENDING_PAYMENT, at: new Date() }],
        expiresAt: new Date(Date.now() + PAYMENT_WINDOW_MINUTES * 60 * 1000),
      }], { session });

      cart.items = [];
      await cart.save({ session });
    }, TXN_OPTIONS);
  } finally {
    await session.endSession();
  }

  res.status(201).json(order);
};

// POST /api/orders/:id/pay   body: { method: 'CARD' | 'UPI' | 'NETBANKING', simulateFailure?: true }
// MOCK payment gateway.   (FR4)
const payOrder = async (req, res) => {
  const { method = 'CARD', simulateFailure = false } = req.body || {};
  if (!PAYMENT_METHODS.includes(method)) {
    res.status(400);
    throw new Error(`Payment method must be one of: ${PAYMENT_METHODS.join(', ')}`);
  }

  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  if (!order.user.equals(req.user._id)) {
    res.status(403);
    throw new Error('You can only pay for your own orders');
  }
  if (order.status !== PENDING_PAYMENT) {
    res.status(400);
    throw new Error(`Order is already ${order.status}`);
  }
  if (order.expiresAt <= new Date()) {
    res.status(400);
    throw new Error('Payment time expired. This order will be cancelled. Please order again.');
  }

  // --- Mock gateway. With a real gateway (Razorpay/Stripe) you'd verify its signature here. ---
  if (simulateFailure) {
    res.status(402);
    throw new Error('Payment failed. Please try again.');
  }
  const transactionId = `TXN_${crypto.randomUUID()}`;

  // ATOMIC: only ONE request can move PENDING_PAYMENT → PAID.
  // A double-click or two tabs can't pay twice.
  const paid = await Order.findOneAndUpdate(
    { _id: order._id, status: PENDING_PAYMENT, expiresAt: { $gt: new Date() } },
    {
      $set: { status: PAID, payment: { method, transactionId, paidAt: new Date() } },
      $push: { statusHistory: { status: PAID, at: new Date() } },
    },
    { returnDocument: 'after' }
  );
  if (!paid) {
    res.status(409);
    throw new Error('Order was already paid, cancelled or expired. Please refresh.');
  }

  res.json(paid);
};

// POST /api/orders/:id/cancel   (owner or admin) → stock goes back
const cancelOrder = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  assertOwnerOrAdmin(order, req.user, res);

  if (![PENDING_PAYMENT, PAID].includes(order.status)) {
    res.status(400);
    throw new Error(`Order cannot be cancelled when it is ${order.status}`);
  }

  const cancelled = await cancelAndRestock(order._id, [PENDING_PAYMENT, PAID]);
  if (!cancelled) {
    res.status(409);
    throw new Error('Order status changed, please refresh');
  }
  res.json(cancelled);
};

// GET /api/orders/my   (FR5)
const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 }).lean();
  res.json(orders);
};

// GET /api/orders/:id   (FR5) owner or admin
const getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  assertOwnerOrAdmin(order, req.user, res);
  await order.populate('user', 'name email');
  res.json(order);
};

// GET /api/orders/track/:id   public order-status lookup
const getOrderTracking = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(404);
    throw new Error('Order not found');
  }

  const order = await Order.findById(req.params.id)
    .select('_id status statusHistory createdAt updatedAt')
    .lean();
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  res.json(order);
};

// GET /api/orders?status=&page=   (admin)
const getAllOrders = async (req, res) => {
  const { page, limit } = parsePagination(req.query, 20, 100);
  const filter = {};
  if (typeof req.query.status === 'string' && Object.values(ORDER_STATUS).includes(req.query.status)) {
    filter.status = req.query.status;
  }

  const [orders, total] = await Promise.all([
    Order.find(filter).populate('user', 'name email').sort({ createdAt: -1 })
      .skip((page - 1) * limit).limit(limit).lean(),
    Order.countDocuments(filter),
  ]);
  res.json({ orders, page, pages: Math.max(1, Math.ceil(total / limit)), total });
};

// PUT /api/orders/:id/status   (admin)  body: { status: 'SHIPPED' | 'DELIVERED' }
const NEXT_STATUS = { [PAID]: SHIPPED, [SHIPPED]: DELIVERED };

const updateOrderStatus = async (req, res) => {
  const { status } = req.body || {};
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  if (NEXT_STATUS[order.status] !== status) {
    res.status(400);
    throw new Error(`Cannot change status from ${order.status} to ${status}`);
  }

  const updated = await Order.findOneAndUpdate(
    { _id: order._id, status: order.status }, // only if nobody changed it meanwhile
    { $set: { status }, $push: { statusHistory: { status, at: new Date() } } },
    { returnDocument: 'after' }
  );
  if (!updated) {
    res.status(409);
    throw new Error('Order was changed by someone else, please refresh');
  }
  res.json(updated);
};

module.exports = {
  placeOrder, payOrder, createRazorpayOrder, verifyRazorpayPayment, cancelOrder, getMyOrders, getOrderById, getOrderTracking,
  getAllOrders, updateOrderStatus,
};
