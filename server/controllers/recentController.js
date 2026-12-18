const RecentView = require('../models/RecentView');
const Product = require('../models/Product');
const MAX_HISTORY = 12;

const getRecent = async (req, res) => {
  const recent = await RecentView.findOne({ user: req.user._id }).populate('products');
  res.json({ products: (recent?.products || []).filter(Boolean).slice(0, MAX_HISTORY) });
};

const syncRecent = async (req, res) => {
  const ids = Array.isArray(req.body?.productIds) ? req.body.productIds.slice(0, MAX_HISTORY) : [];
  const valid = await Product.find({ _id: { $in: ids } }).select('_id').lean();
  const validIds = ids.filter((id) => valid.some((p) => String(p._id) === String(id)));
  const uniqueIds = [...new Set(validIds.reverse())].slice(0, MAX_HISTORY);
  const recent = await RecentView.findOneAndUpdate(
    { user: req.user._id },
    { $set: { products: uniqueIds } },
    { upsert: true, new: true }
  ).populate('products');
  res.json({ products: (recent.products || []).filter(Boolean) });
};

const addRecent = async (req, res) => {
  const product = await Product.findById(req.params.productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  let recent = await RecentView.findOne({ user: req.user._id });
  if (!recent) recent = await RecentView.create({ user: req.user._id, products: [] });
  recent.products = [product._id, ...recent.products.filter((id) => !id.equals(product._id))].slice(0, MAX_HISTORY);
  await recent.save();
  await recent.populate('products');
  res.json({ products: recent.products.filter(Boolean) });
};

module.exports = { getRecent, syncRecent, addRecent };
