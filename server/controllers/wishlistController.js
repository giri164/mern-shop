const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');

const getWishlist = async (req, res) => {
  let wishlist = await Wishlist.findOne({ user: req.user._id }).populate('products');
  if (!wishlist) wishlist = await Wishlist.create({ user: req.user._id, products: [] });
  const products = wishlist.products.filter(Boolean);
  res.json({ products });
};

const addToWishlist = async (req, res) => {
  const product = await Product.findById(req.params.productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  const wishlist = await Wishlist.findOneAndUpdate(
    { user: req.user._id },
    { $addToSet: { products: product._id } },
    { upsert: true, new: true }
  ).populate('products');
  res.json({ products: wishlist.products.filter(Boolean) });
};

const removeFromWishlist = async (req, res) => {
  const wishlist = await Wishlist.findOneAndUpdate(
    { user: req.user._id },
    { $pull: { products: req.params.productId } },
    { new: true }
  ).populate('products');
  res.json({ products: wishlist?.products.filter(Boolean) || [] });
};

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
