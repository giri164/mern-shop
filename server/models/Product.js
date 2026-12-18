const mongoose = require('mongoose');
const { CATEGORIES } = require('../utils/constants');

const variantSchema = new mongoose.Schema({
  sku: { type: String, required: true, trim: true },
  name: { type: String, trim: true, default: '' },
  size: { type: String, trim: true, default: '' },
  color: { type: String, trim: true, default: '' },
  price: { type: Number, min: 0 },
  stock: { type: Number, required: true, min: 0, default: 0 },
}, { _id: false });

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    mrp: { type: Number, min: 0 },
    highlights: { type: [String], default: [] },
    howToUse: { type: String, default: '' },
    ingredients: { type: String, default: '' },
    tags: { type: [String], default: [] },
    image: { type: String, required: true },
    category: { type: String, required: true, enum: CATEGORIES },
    stock: { type: Number, required: true, min: 0, default: 0 },
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    variants: { type: [variantSchema], default: [] },
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', brand: 'text' }, { weights: { name: 5, brand: 2 } });
productSchema.index({ category: 1, createdAt: -1 });
productSchema.index({ brand: 1 });

module.exports = mongoose.model('Product', productSchema);
