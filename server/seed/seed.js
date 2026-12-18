require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Product = require('../models/Product');
const Review = require('../models/Review');
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const Coupon = require('../models/Coupon');
const Wishlist = require('../models/Wishlist');
const RecentView = require('../models/RecentView');
const products = require('./products');

const sampleReviews = [
  { rating: 5, comment: 'Excellent quality, totally worth the price.' },
  { rating: 4, comment: 'Very good product, delivery was quick.' },
  { rating: 3, comment: 'Okay for the price, could be better.' },
];

const seed = async () => {
  await connectDB();

  await Promise.all([
    Order.deleteMany(), Cart.deleteMany(), Review.deleteMany(),
    Product.deleteMany(), User.deleteMany(), Coupon.deleteMany(), Wishlist.deleteMany(), RecentView.deleteMany(),
  ]);
  
  await Promise.all([User, Product, Review, Cart, Order, Coupon, Wishlist, RecentView].map((model) => model.syncIndexes()));

  
  const admin = await User.create({ name: 'Admin', email: 'admin@shop.com', password: 'admin123', isAdmin: true });
  const user = await User.create({ name: 'Test User', email: 'user@shop.com', password: 'user123' });

  const created = await Product.insertMany(products);
  await Coupon.create({
    code: 'WELCOME10',
    type: 'PERCENT',
    value: 10,
    minOrderValue: 500,
    maxDiscount: 2000,
    usageLimit: 100,
    expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
  });

  
  for (const [i, product] of created.slice(0, 6).entries()) {
    for (const [j, reviewer] of [admin, user].entries()) {
      const sample = sampleReviews[(i + j) % sampleReviews.length];
      await Review.create({ product: product._id, user: reviewer._id, name: reviewer.name, ...sample });
    }
    await Review.recalcProductRating(product._id);
  }

  console.log(`Database seeded: 2 users, ${created.length} products, 12 reviews`);
  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
