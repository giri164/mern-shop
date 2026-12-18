require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const { startExpiredOrderJob } = require('./jobs/releaseExpiredOrders');
const wishlistRoutes = require('./routes/wishlistRoutes');
const recentRoutes = require('./routes/recentRoutes');
const couponRoutes = require('./routes/couponRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

if (process.env.TRUST_PROXY === 'true') app.set('trust proxy', 1);
else app.set('trust proxy', false);

app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}));
app.use(compression());
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    const corsError = new Error('Origin is not allowed by CORS');
    corsError.statusCode = 403;
    return callback(corsError);
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 600,
}));
app.use(express.json({ limit: '100kb' }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'tiny' : 'dev')); 

app.use('/api', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 1000,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests, please try again later' },
}));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/recent', recentRoutes);
app.use('/api/coupons', couponRoutes);
app.use('/api/admin', adminRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
const startServer = async () => {
  if (process.env.NODE_ENV === 'production') {
    if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
      console.error('Production startup requires MONGO_URI and JWT_SECRET');
      process.exit(1);
    }
    if (process.env.JWT_SECRET.length < 32) {
      console.error('Production JWT_SECRET must be at least 32 characters');
      process.exit(1);
    }
    if (!process.env.CLIENT_URL) {
      console.error('Production startup requires CLIENT_URL');
      process.exit(1);
    }
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.error('Production startup requires SMTP_HOST, SMTP_USER, and SMTP_PASS');
      process.exit(1);
    }
  }
  try {
    await connectDB();
    const server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    startExpiredOrderJob();

    const shutdown = (signal) => {
      console.log(`${signal} received, shutting down`);
      server.close(async () => {
        const mongoose = require('mongoose');
        await mongoose.disconnect();
        process.exit(0);
      });
      setTimeout(() => process.exit(1), 10000).unref();
    };
    process.once('SIGTERM', () => shutdown('SIGTERM'));
    process.once('SIGINT', () => shutdown('SIGINT'));
  } catch (err) {
    console.error('Server startup failed');
    process.exit(1);
  }
};

if (require.main === module) startServer();

module.exports = { app, startServer };
