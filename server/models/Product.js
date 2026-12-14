const mongoose = require('mongoose');
const { CATEGORIES } = require('../utils/constants');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, required: true },
    category: { type: String, required: true, enum: CATEGORIES },
    stock: { type: Number, required: true, min: 0, default: 0 }, 
    rating: { type: Number, default: 0 },     
    numReviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);


productSchema.index({ name: 'text', brand: 'text' }, { weights: { name: 5, brand: 2 } });
productSchema.index({ category: 1, createdAt: -1 });

module.exports = mongoose.model('Product', productSchema);
