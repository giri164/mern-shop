require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
// const productRoutes = require('./routes/productRoutes');                  // Step 6
// const authRoutes = require('./routes/authRoutes');                        // Step 7
// const cartRoutes = require('./routes/cartRoutes');                        // Step 9
// const orderRoutes = require('./routes/orderRoutes');                      // Step 10
// const { startExpiredOrderJob } = require('./jobs/releaseExpiredOrders');  // Step 10

const app = express();

app.get('/', (req, res) => {
  res.send('API is running...');
})

app.set('trust proxy', 1); // needed on Render so rate limiting sees real user IPs
app.use(helmet());
app.use(compression());
app.use(cors({ origin: (process.env.CLIENT_URL || 'http://localhost:5173').split(',').map((u) => u.trim()) }));
app.use(express.json({ limit: '100kb' }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'tiny' : 'dev')); // logs response time in ms

// Max 1000 requests per 15 minutes per IP
app.use('/api', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 1000,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests, please try again later' },
}));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// app.use('/api/products', productRoutes);  
// app.use('/api/auth', authRoutes);         
// app.use('/api/cart', cartRoutes);         
// app.use('/api/orders', orderRoutes);      

app.use(notFound);
app.use(errorHandler);


const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  // startExpiredOrderJob();                 // Step 10
});
