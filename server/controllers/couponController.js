const Coupon = require('../models/Coupon');
const { round2 } = require('../utils/helpers');

const normalizeCode = (code) => String(code || '').trim().toUpperCase();

const calculateDiscount = (coupon, subtotal) => {
  let discount = coupon.type === 'PERCENT'
    ? subtotal * coupon.value / 100
    : coupon.value;
  if (coupon.maxDiscount != null) discount = Math.min(discount, coupon.maxDiscount);
  return round2(Math.min(discount, subtotal));
};

const validateCoupon = async (req, res) => {
  const code = normalizeCode(req.body?.code);
  const subtotal = Number(req.body?.subtotal);
  if (!code) {
    res.status(400);
    throw new Error('Coupon code is required');
  }
  if (!Number.isFinite(subtotal) || subtotal < 0) {
    res.status(400);
    throw new Error('Invalid order subtotal');
  }
  const coupon = await Coupon.findOne({ code });
  if (!coupon) {
    res.status(404);
    throw new Error('Coupon not found');
  }
  if (!coupon.active) {
    res.status(400);
    throw new Error('This coupon is inactive');
  }
  if (coupon.expiresAt && coupon.expiresAt <= new Date()) {
    res.status(400);
    throw new Error('This coupon has expired');
  }
  if (coupon.usageLimit != null && coupon.usedCount >= coupon.usageLimit) {
    res.status(400);
    throw new Error('This coupon has reached its usage limit');
  }
  if (subtotal < coupon.minOrderValue) {
    res.status(400);
    throw new Error(`Minimum order value is ₹${coupon.minOrderValue}`);
  }
  res.json({
    code: coupon.code,
    type: coupon.type,
    value: coupon.value,
    discount: calculateDiscount(coupon, subtotal),
  });
};

const listCoupons = async (req, res) => {
  res.json({ coupons: await Coupon.find().sort({ createdAt: -1 }).lean() });
};

const createCoupon = async (req, res) => {
  const body = req.body || {};
  const data = {
    code: normalizeCode(body.code),
    type: body.type,
    value: Number(body.value),
    minOrderValue: Number(body.minOrderValue || 0),
    maxDiscount: body.maxDiscount === '' || body.maxDiscount == null ? null : Number(body.maxDiscount),
    usageLimit: body.usageLimit === '' || body.usageLimit == null ? null : Number(body.usageLimit),
    expiresAt: body.expiresAt ? new Date(body.expiresAt) : null,
    active: body.active !== false,
  };
  if (!data.code || !['PERCENT', 'FIXED'].includes(data.type) ||
      !Number.isFinite(data.value) || data.value < 0 ||
      (data.type === 'PERCENT' && data.value > 100)) {
    res.status(400);
    throw new Error('Invalid coupon fields');
  }
  if (!Number.isFinite(data.minOrderValue) || data.minOrderValue < 0 ||
      (data.maxDiscount !== null && (!Number.isFinite(data.maxDiscount) || data.maxDiscount < 0)) ||
      (data.usageLimit !== null && (!Number.isInteger(data.usageLimit) || data.usageLimit < 1))) {
    res.status(400);
    throw new Error('Invalid coupon limits');
  }
  if (data.expiresAt && Number.isNaN(data.expiresAt.getTime())) {
    res.status(400);
    throw new Error('Invalid coupon expiration date');
  }
  res.status(201).json(await Coupon.create(data));
};

module.exports = { validateCoupon, listCoupons, createCoupon, calculateDiscount, normalizeCode };
