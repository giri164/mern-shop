const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateDiscount } = require('../controllers/couponController');

test('percentage coupon applies and respects max discount', () => {
  const coupon = { type: 'PERCENT', value: 20, maxDiscount: 500 };
  assert.equal(calculateDiscount(coupon, 10000), 500);
});

test('fixed coupon never exceeds subtotal', () => {
  const coupon = { type: 'FIXED', value: 750, maxDiscount: null };
  assert.equal(calculateDiscount(coupon, 500), 500);
});

test('zero subtotal produces no discount', () => {
  const coupon = { type: 'PERCENT', value: 10, maxDiscount: null };
  assert.equal(calculateDiscount(coupon, 0), 0);
});
