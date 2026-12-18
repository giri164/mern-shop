const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const { sendPasswordResetOtp } = require('../services/emailService');

const userResponse = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  isAdmin: user.isAdmin,
  token: generateToken(user),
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

const createResetOtp = async (email) => {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail })
    .select('+resetOtpHash +resetOtpExpires +resetOtpSentAt +resetOtpAttempts');

  if (!user) return null;

  if (user.resetOtpSentAt && Date.now() - new Date(user.resetOtpSentAt).getTime() < 60 * 1000) {
    return { resendIn: Math.ceil((60 * 1000 - (Date.now() - new Date(user.resetOtpSentAt).getTime())) / 1000) };
  }

  const code = String(crypto.randomInt(100000, 1000000));
  user.resetOtpHash = await bcrypt.hash(code, 10);
  user.resetOtpExpires = new Date(Date.now() + 10 * 60 * 1000);
  user.resetOtpSentAt = new Date();
  user.resetOtpAttempts = 0;
  await user.save();

  try {
    await sendPasswordResetOtp(normalizedEmail, code);
  } catch (error) {
    user.resetOtpHash = undefined;
    user.resetOtpExpires = undefined;
    user.resetOtpSentAt = undefined;
    user.resetOtpAttempts = 0;
    await user.save();
    throw error;
  }
  return { resendIn: 60 };
};

// POST /api/auth/forgot-password
const forgotPassword = async (req, res) => {
  const email = req.body?.email;
  if (typeof email !== 'string' || !email.trim() || email.trim().length > 254) {
    res.status(400);
    throw new Error('Enter a valid email address');
  }
  const result = await createResetOtp(email);
  res.json({ message: 'If an account exists for this email, a reset code was sent.', resendIn: result?.resendIn || 60 });
};

// POST /api/auth/resend-otp
const resendResetOtp = async (req, res) => {
  const email = req.body?.email;
  if (typeof email !== 'string' || !email.trim()) {
    res.status(400);
    throw new Error('Enter a valid email address');
  }
  const result = await createResetOtp(email);
  res.json({ message: 'If an account exists for this email, a reset code was sent.', resendIn: result?.resendIn || 60 });
};

// POST /api/auth/reset-password
const resetPassword = async (req, res) => {
  const { email, code, password } = req.body || {};
  if (typeof email !== 'string' || typeof code !== 'string' || typeof password !== 'string') {
    res.status(400);
    throw new Error('Email, code, and password are required');
  }
  if (!/^[0-9]{6}$/.test(code)) {
    res.status(400);
    throw new Error('Enter the 6-digit reset code');
  }
  if (password.length < 6 || password.length > 72) {
    res.status(400);
    throw new Error('Password must be between 6 and 72 characters');
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() })
    .select('+resetOtpHash +resetOtpExpires +resetOtpSentAt +resetOtpAttempts');
  if (!user || !user.resetOtpHash || !user.resetOtpExpires) {
    res.status(400);
    throw new Error('Reset code is invalid or has expired');
  }
  if (new Date(user.resetOtpExpires).getTime() < Date.now()) {
    res.status(400);
    throw new Error('Reset code is invalid or has expired');
  }
  if (Number(user.resetOtpAttempts || 0) >= 5) {
    res.status(429);
    throw new Error('Too many incorrect attempts. Request a new reset code.');
  }

  const valid = await bcrypt.compare(code, user.resetOtpHash);
  if (!valid) {
    user.resetOtpAttempts = Number(user.resetOtpAttempts || 0) + 1;
    await user.save();
    res.status(400);
    throw new Error('Incorrect reset code');
  }

  user.password = password;
  user.tokenVersion = Number(user.tokenVersion || 0) + 1;
  user.resetOtpHash = undefined;
  user.resetOtpExpires = undefined;
  user.resetOtpSentAt = undefined;
  user.resetOtpAttempts = 0;
  await user.save();

  res.json(userResponse(user));
};

// GET /api/auth/me
const getMe = (req, res) => {
  res.json(req.user); // set by protect middleware (no password)
};

module.exports = { register, login, getMe, forgotPassword, resendResetOtp, resetPassword };
