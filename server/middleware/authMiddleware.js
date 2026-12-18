const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Only logged-in users can pass
const protect = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401);
    throw new Error('Not authorized, no token');
  }

  let decoded;
  try {
    decoded = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
  } catch {
    res.status(401);
    throw new Error('Not authorized, invalid token');
  }

  const user = await User.findById(decoded.id).select('-password');
  if (!user) {
    res.status(401);
    throw new Error('Not authorized, user not found');
  }
  if (Number(decoded.tokenVersion || 0) !== Number(user.tokenVersion || 0)) {
    res.status(401);
    throw new Error('Not authorized, session expired');
  }

  req.user = user;
  next();
};

// Only admins can pass (use AFTER protect)
const admin = (req, res, next) => {
  if (req.user && req.user.isAdmin) return next();
  res.status(403);
  throw new Error('Admin access only');
};

module.exports = { protect, admin };
