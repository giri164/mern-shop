const crypto = require('crypto');
const mongoose = require('mongoose');
const Razorpay = require('razorpay');
const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const Coupon = require('../models/Coupon');
const { TXN_OPTIONS, cancelAndRestock } = require('../services/orderService');
const {
  ORDER_STATUS, PAYMENT_METHODS, PAYMENT_WINDOW_MINUTES, FREE_SHIPPING_MIN, SHIPPING_FEE,
} = require('../utils/constants');
const { round2, parsePagination } = require('../utils/helpers');

const { PENDING_PAYMENT, PAID, PROCESSING, SHIPPED, DELIVERED } = ORDER_STATUS;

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

  const amount = Math.round(order.totalPrice * 100);
  if (!Number.isFinite(amount) || amount < 100) {
    res.status(400);
    throw new Error('Razorpay minimum payment amount is 100 paise');
  }

  let razorpayOrder;
  try {
    const razorpay = getRazorpay();
    razorpayOrder = await razorpay.orders.create({
      amount,
      currency: 'INR',
      receipt: `order_${order._id}`,
      notes: { orderId: String(order._id), userId: String(req.user._id) },
    });
  } catch (err) {
    const statusCode = err.statusCode || err.status;
    if (statusCode === 401) {
      res.status(401);
      throw new Error('Razorpay authentication failed');
    }
    res.status(500);
    throw new Error('Unable to create Razorpay order');
  }
  order.payment = {
    ...(order.payment?.toObject?.() || order.payment || {}),
    razorpayOrderId: razorpayOrder.id,
  };
  await order.save();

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
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  if (!order.user.equals(req.user._id)) {
    res.status(403);
    throw new Error('You can only verify your own payment');
  }
  if (order.payment?.razorpayOrderId !== razorpayOrderId) {
    res.status(400);
    throw new Error('Razorpay order does not belong to this order');
  }

  const expectedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpayOrderId}|${paymentId}`)
    .digest('hex');
  if (Buffer.from(expectedSignature).length !== Buffer.from(signature).length ||
      !crypto.timingSafeEqual(Buffer.from(expectedSignature), Buffer.from(signature))) {
    res.status(400);
    throw new Error('Razorpay payment verification failed');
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
  const couponCode = String((req.body || {}).couponCode || '').trim().toUpperCase();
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
        let product;
        let unitPrice;
        let variantName = '';
        if (item.variantSku) {
          product = await Product.findOneAndUpdate(
            { _id: item.product, 'variants.sku': item.variantSku, 'variants.stock': { $gte: item.qty } },
            { $inc: { 'variants.$.stock': -item.qty } },
            { returnDocument: 'after', session }
          );
          if (product) {
            const variant = product.variants.find((v) => v.sku === item.variantSku);
            unitPrice = variant?.price ?? product.price;
            variantName = variant?.name || `${variant?.color || ''} ${variant?.size || ''}`.trim();
          }
        } else {
          product = await Product.findOneAndUpdate(
            { _id: item.product, stock: { $gte: item.qty } },
            { $inc: { stock: -item.qty } },
            { returnDocument: 'after', session }
          );
          unitPrice = product?.price;
        }

        if (!product) {
          const current = await Product.findById(item.product).session(session);
          res.status(409);
          if (item.variantSku && current) {
            const variant = current.variants.find((v) => v.sku === item.variantSku);
            throw new Error(variant ? `Only ${variant.stock} available for ${current.name}.` : 'This variant is no longer available.');
          }
          throw new Error(current
            ? `Only ${current.stock} left of ${current.name}. Please update your cart.`
            : 'A product in your cart is no longer available');
        }

        // Price comes from the DATABASE, never from the frontend
        items.push({
          product: product._id,
          name: product.name,
          image: product.image,
          price: unitPrice,
          qty: item.qty,
          variantSku: item.variantSku || '',
          variantName,
        });
        itemsPrice += unitPrice * item.qty;
      }

      itemsPrice = round2(itemsPrice);
      let discountPrice = 0;
      if (couponCode) {
        const coupon = await Coupon.findOne({ code: couponCode }).session(session);
        if (!coupon || !coupon.active) { res.status(400); throw new Error('Coupon is invalid or inactive'); }
        if (coupon.expiresAt && coupon.expiresAt <= new Date()) { res.status(400); throw new Error('Coupon has expired'); }
        if (coupon.usageLimit != null && coupon.usedCount >= coupon.usageLimit) { res.status(400); throw new Error('Coupon usage limit reached'); }
        if (coupon.usedBy?.some((id) => id.equals(req.user._id))) { res.status(400); throw new Error('This coupon has already been used'); }
        if (itemsPrice < coupon.minOrderValue) { res.status(400); throw new Error(`Minimum order value is ₹${coupon.minOrderValue}`); }
        discountPrice = coupon.type === 'PERCENT' ? itemsPrice * coupon.value / 100 : coupon.value;
        if (coupon.maxDiscount != null) discountPrice = Math.min(discountPrice, coupon.maxDiscount);
        discountPrice = round2(Math.min(discountPrice, itemsPrice));
        const consumed = await Coupon.findOneAndUpdate(
          {
            _id: coupon._id,
            active: true,
            usedBy: { $ne: req.user._id },
            $or: [
              { usageLimit: null },
              { $expr: { $lt: ['$usedCount', '$usageLimit'] } },
            ],
          },
          { $inc: { usedCount: 1 }, $addToSet: { usedBy: req.user._id } },
          { session }
        );
        if (!consumed) { res.status(409); throw new Error('Coupon could not be applied'); }
      }
      const shippingPrice = itemsPrice >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;

      [order] = await Order.create([{
        user: req.user._id,
        items,
        shippingAddress,
        itemsPrice,
        shippingPrice,
        discountPrice,
        couponCode,
        totalPrice: round2(itemsPrice - discountPrice + shippingPrice),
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
  if (process.env.NODE_ENV === 'production') {
    res.status(400);
    throw new Error('Mock payments are disabled in production');
  }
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
  if (req.query.start || req.query.end) {
    if (!req.query.start || !req.query.end) {
      res.status(400);
      throw new Error('Both start and end dates are required');
    }
    const start = new Date(`${req.query.start}T00:00:00.000Z`);
    const end = new Date(`${req.query.end}T23:59:59.999Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(req.query.start) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(req.query.end) ||
        Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) ||
        start > end) {
      res.status(400);
      throw new Error('Invalid order date range');
    }
    filter.createdAt = { $gte: start, $lte: end };
  }
  if (typeof req.query.search === 'string' && req.query.search.trim()) {
    const search = req.query.search.trim();
    const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const matches = await Order.aggregate([
      { $lookup: { from: 'users', localField: 'user', foreignField: '_id', as: 'customer' } },
      { $unwind: '$customer' },
      { $match: { $or: [
        { 'customer.name': { $regex: escaped, $options: 'i' } },
        { 'customer.email': { $regex: escaped, $options: 'i' } },
        { 'shippingAddress.fullName': { $regex: escaped, $options: 'i' } },
      ] } },
      { $project: { _id: 1 } },
    ]);
    const ids = matches.map((match) => match._id);
    if (mongoose.isValidObjectId(search)) ids.push(new mongoose.Types.ObjectId(search));
    filter._id = { $in: [...new Set(ids.map(String))].map((id) => new mongoose.Types.ObjectId(id)) };
  }

  const [orders, total] = await Promise.all([
    Order.find(filter).populate('user', 'name email').sort({ createdAt: -1 })
      .skip((page - 1) * limit).limit(limit).lean(),
    Order.countDocuments(filter),
  ]);
  res.json({ orders, page, pages: Math.max(1, Math.ceil(total / limit)), total });
};

// PUT /api/orders/:id/status   (admin)  body: { status: 'SHIPPED' | 'DELIVERED' }
const NEXT_STATUS = { [PAID]: PROCESSING, [PROCESSING]: SHIPPED, [SHIPPED]: DELIVERED };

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
