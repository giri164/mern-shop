const mongoose = require('mongoose');
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const { ORDER_STATUS } = require('../utils/constants');
const { parsePagination } = require('../utils/helpers');

const parseDate = (value, endOfDay = false) => {
  if (!value) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T${endOfDay ? '23:59:59.999' : '00:00:00.000'}Z`);
  return Number.isNaN(date.getTime()) ? null : date;
};

const validateRange = (req, res) => {
  const { start, end, period = '30d' } = req.query;
  let startDate;
  let endDate = new Date();

  if (start || end) {
    if (!start || !end) {
      res.status(400);
      throw new Error('Both start and end dates are required');
    }
    startDate = parseDate(start);
    endDate = parseDate(end, true);
    if (!startDate || !endDate) {
      res.status(400);
      throw new Error('Dates must use YYYY-MM-DD format');
    }
  } else {
    startDate = new Date(endDate);
    if (period === 'daily') {
      startDate.setUTCHours(0, 0, 0, 0);
    } else if (period === 'monthly') {
      startDate = new Date(Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth(), 1));
    } else {
      const days = period === '7d' || period === 'weekly' ? 7 : 30;
      startDate.setUTCDate(startDate.getUTCDate() - days + 1);
      startDate.setUTCHours(0, 0, 0, 0);
    }
  }
  if (startDate > endDate) {
    res.status(400);
    throw new Error('Start date cannot be after end date');
  }
  return { startDate, endDate };
};

const revenueFilter = (startDate, endDate) => ({
  status: { $in: [ORDER_STATUS.PAID, ORDER_STATUS.PROCESSING, ORDER_STATUS.SHIPPED, ORDER_STATUS.DELIVERED] },
  createdAt: { $gte: startDate, $lte: endDate },
});

const getAnalytics = async (req, res) => {
  const { startDate, endDate } = validateRange(req, res);
  const filter = revenueFilter(startDate, endDate);

  const [summary, trend, topProducts, categories] = await Promise.all([
    Order.aggregate([
      { $match: filter },
      { $group: { _id: null, sales: { $sum: '$totalPrice' }, orders: { $sum: 1 } } },
    ]),
    Order.aggregate([
      { $match: filter },
      { $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt', timezone: 'UTC' } },
        sales: { $sum: '$totalPrice' },
        orders: { $sum: 1 },
      } },
      { $sort: { _id: 1 } },
    ]),
    Order.aggregate([
      { $match: filter },
      { $unwind: '$items' },
      { $group: { _id: '$items.product', name: { $first: '$items.name' }, quantity: { $sum: '$items.qty' }, revenue: { $sum: { $multiply: ['$items.price', '$items.qty'] } } } },
      { $sort: { quantity: -1 } },
      { $limit: 8 },
    ]),
    Order.aggregate([
      { $match: filter },
      { $unwind: '$items' },
      { $lookup: { from: 'products', localField: 'items.product', foreignField: '_id', as: 'product' } },
      { $unwind: { path: '$product', preserveNullAndEmptyArrays: true } },
      { $group: { _id: { $ifNull: ['$product.category', 'Unknown'] }, revenue: { $sum: { $multiply: ['$items.price', '$items.qty'] } }, quantity: { $sum: '$items.qty' } } },
      { $sort: { revenue: -1 } },
    ]),
  ]);

  const revenueSummary = summary[0] || { sales: 0, orders: 0 };
  const customerCount = await User.countDocuments({ isAdmin: { $ne: true } });

  res.json({
    metrics: {
      totalSales: revenueSummary.sales,
      totalOrders: revenueSummary.orders,
      averageOrderValue: revenueSummary.orders ? revenueSummary.sales / revenueSummary.orders : 0,
      totalCustomers: customerCount,
    },
    trend,
    topProducts,
    categories,
  });
};

const getInventory = async (req, res) => {
  const threshold = Math.max(0, Number(req.query.threshold ?? 5));
  if (!Number.isInteger(threshold)) {
    res.status(400);
    throw new Error('Low-stock threshold must be a whole number');
  }
  const [products, lowStockCount, outOfStockCount] = await Promise.all([
    Product.find().select('name brand category price stock variants updatedAt').sort({ stock: 1, name: 1 }).lean(),
    Product.countDocuments({ $or: [{ stock: { $gt: 0, $lte: threshold } }, { 'variants.stock': { $gt: 0, $lte: threshold } }] }),
    Product.countDocuments({ stock: { $lte: 0 } }),
  ]);
  res.json({
    threshold,
    lowStockCount,
    outOfStockCount,
    products: products.map((product) => ({
      ...product,
      lowStock: product.stock > 0 && product.stock <= threshold,
      outOfStock: product.stock <= 0,
      variants: (product.variants || []).map((variant) => ({
        ...variant,
        lowStock: variant.stock > 0 && variant.stock <= threshold,
        outOfStock: variant.stock <= 0,
      })),
    })),
  });
};

const updateStock = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    res.status(400);
    throw new Error('Invalid product ID');
  }
  const stock = validateStockValue(req.body?.stock);
  const variantSku = typeof req.body?.variantSku === 'string' ? req.body.variantSku.trim() : '';
  if (stock === null) {
    res.status(400);
    throw new Error('Stock must be a whole number of at least 0');
  }

  let product;
  if (variantSku) {
    product = await Product.findOneAndUpdate(
      { _id: id, 'variants.sku': variantSku },
      { $set: { 'variants.$.stock': stock } },
      { returnDocument: 'after', runValidators: true }
    );
    if (!product) {
      res.status(404);
      throw new Error('Product variant not found');
    }
  } else {
    product = await Product.findOneAndUpdate(
      { _id: id },
      { $set: { stock } },
      { returnDocument: 'after', runValidators: true }
    );
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }
  }
  res.json({ message: 'Inventory updated', product });
};

const getCustomers = async (req, res) => {
  const { page, limit } = parsePagination(req.query, 20, 100);
  const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
  const filter = { isAdmin: { $ne: true } };
  if (search) {
    const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [
      { name: { $regex: escaped, $options: 'i' } },
      { email: { $regex: escaped, $options: 'i' } },
    ];
  }

  const [users, total] = await Promise.all([
    User.find(filter).select('_id name email createdAt').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    User.countDocuments(filter),
  ]);
  const ids = users.map((user) => user._id);
  const summaries = await Order.aggregate([
    { $match: { user: { $in: ids } } },
    { $group: { _id: '$user', orderCount: { $sum: 1 }, spent: { $sum: { $cond: [{ $in: ['$status', [ORDER_STATUS.PAID, ORDER_STATUS.PROCESSING, ORDER_STATUS.SHIPPED, ORDER_STATUS.DELIVERED]] }, '$totalPrice', 0] } }, lastOrderAt: { $max: '$createdAt' } } },
  ]);
  const summaryMap = new Map(summaries.map((summary) => [String(summary._id), summary]));
  const customers = users.map((user) => {
    const summary = summaryMap.get(String(user._id));
    return { ...user, orderCount: summary?.orderCount || 0, spent: summary?.spent || 0, lastOrderAt: summary?.lastOrderAt || null };
  });

  res.json({ customers, page, pages: Math.max(1, Math.ceil(total / limit)), total });
};

const validateStockValue = (value) => {
  const stock = Number(value);
  return Number.isInteger(stock) && stock >= 0 ? stock : null;
};

module.exports = { getAnalytics, getInventory, updateStock, getCustomers, validateRange, validateStockValue, revenueFilter };
