const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const userResponse = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  isAdmin: user.isAdmin,
  token: generateToken(user._id),
});

// POST /api/auth/register
const register = async (req, res) => {
  const { name, email, password } = req.body || {};

  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Name, email and password are required');
  }
  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
    res.status(400);
    throw new Error('Name must be between 2 and 100 characters');
  }
  if (typeof email !== 'string' || email.trim().length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    res.status(400);
    throw new Error('Enter a valid email address');
  }
  if (typeof password !== 'string' || password.length < 6 || password.length > 72) {
    res.status(400);
    throw new Error('Password must be between 6 and 72 characters');
  }

  const exists = await User.findOne({ email: String(email).toLowerCase() });
  if (exists) {
    res.status(409);
    throw new Error('Email already registered');
  }

  const user = await User.create({ name, email, password });
  res.status(201).json(userResponse(user));
};

// POST /api/auth/login
const login = async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    res.status(400);
    throw new Error('Email and password are required');
  }
  if (typeof email !== 'string' || typeof password !== 'string' ||
      email.trim().length > 254 || password.length > 72) {
    res.status(400);
    throw new Error('Invalid login details');
  }

  const user = await User.findOne({ email: String(email).toLowerCase() });
  if (!user || !(await user.matchPassword(String(password)))) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  res.json(userResponse(user));
};

// GET /api/auth/me
const getMe = (req, res) => {
  res.json(req.user); // set by protect middleware (no password)
};

module.exports = { register, login, getMe };
