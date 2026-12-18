const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { round2 } = require('../utils/helpers');

// Get the user's cart, or create an empty one
const getOrCreateCart = (userId) =>
  Cart.findOneAndUpdate(
    { user: userId },
    { $setOnInsert: { items: [] } },
    { upsert: true, returnDocument: 'after' }
  );

// Build the response with product details and prices
const cartResponse = async (cart) => {
  await cart.populate('items.product', 'name brand price image stock variants');
  const items = cart.items
    .filter((item) => item.product) // skip products that were deleted
    .map((item) => {
      const variant = item.variantSku
        ? item.product.variants?.find((v) => v.sku === item.variantSku)
        : null;
      const price = variant?.price ?? item.product.price;
      return {
        product: item.product,
        qty: item.qty,
        variantSku: item.variantSku || '',
        variantName: variant?.name || '',
        subtotal: round2(price * item.qty),
      };
    });
  return {
    items,
    itemsPrice: round2(items.reduce((sum, item) => sum + item.subtotal, 0)),
    totalItems: items.reduce((sum, item) => sum + item.qty, 0),
  };
};

const parseQty = (value, res) => {
  const qty = Number(value);
  if (!Number.isInteger(qty) || qty < 1) {
    res.status(400);
    throw new Error('Quantity must be a whole number of at least 1');
  }
  return qty;
};

const checkStock = (product, qty, res) => {
  if (qty > product.stock) {
    res.status(400);
    throw new Error(product.stock === 0
      ? `${product.name} is out of stock`
      : `Only ${product.stock} of ${product.name} available`);
  }
};

// GET /api/cart
const getCart = async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  res.json(await cartResponse(cart));
};

// POST /api/cart   body: { productId, qty }
const addToCart = async (req, res) => {
  const { productId, qty = 1, variantSku = '' } = req.body || {};
  const quantity = parseQty(qty, res);

  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const cart = await getOrCreateCart(req.user._id);
  let stock = product.stock;
  if (product.variants?.length) {
    const variant = product.variants.find((v) => v.sku === variantSku);
    if (!variant) {
      res.status(400);
      throw new Error('Please select a valid product variant');
    }
    stock = variant.stock;
  } else if (variantSku) {
    res.status(400);
    throw new Error('This product does not support the selected variant');
  }
  if (quantity > stock) {
    res.status(400);
    throw new Error(stock === 0 ? `${product.name} is out of stock` : `Only ${stock} available`);
  }

  const existing = cart.items.find((item) =>
    item.product.equals(product._id) && (item.variantSku || '') === String(variantSku)
  );
  const newQty = (existing ? existing.qty : 0) + quantity;
  if (newQty > stock) {
    res.status(400);
    throw new Error(`Only ${stock} available`);
  }

  if (existing) existing.qty = newQty;
  else cart.items.push({ product: product._id, qty: quantity, variantSku: String(variantSku) });

  await cart.save();
  res.json(await cartResponse(cart));
};

// PUT /api/cart/:productId   body: { qty }
const updateCartItem = async (req, res) => {
  const quantity = parseQty((req.body || {}).qty, res);
  const variantSku = String((req.body || {}).variantSku || '');
  const cart = await getOrCreateCart(req.user._id);
  const item = cart.items.find((i) =>
    i.product.toString() === req.params.productId && (i.variantSku || '') === variantSku
  );
  if (!item) {
    res.status(404);
    throw new Error('Item not in cart');
  }

  const product = await Product.findById(req.params.productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  let stock = product.stock;
  if (variantSku) {
    const variant = product.variants?.find((v) => v.sku === variantSku);
    if (!variant) {
      res.status(400);
      throw new Error('The selected product variant is no longer available');
    }
    stock = variant.stock;
  }
  checkStock({ ...product.toObject(), stock }, quantity, res);

  item.qty = quantity;
  await cart.save();
  res.json(await cartResponse(cart));
};

// DELETE /api/cart/:productId
const removeCartItem = async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  const variantSku = String(req.query.variantSku || '');
  cart.items = cart.items.filter((i) =>
    i.product.toString() !== req.params.productId || (i.variantSku || '') !== variantSku
  );
  await cart.save();
  res.json(await cartResponse(cart));
};

// DELETE /api/cart
const clearCart = async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  cart.items = [];
  await cart.save();
  res.json(await cartResponse(cart));
};

module.exports = { getCart, addToCart, updateCartItem, removeCartItem, clearCart };
