const test = require('node:test');
const assert = require('node:assert/strict');
const { validateStockValue, revenueFilter } = require('../controllers/adminController');
const { ORDER_STATUS } = require('../utils/constants');

test('inventory rejects negative stock', () => {
  assert.equal(validateStockValue(-1), null);
});

test('inventory rejects fractional stock', () => {
  assert.equal(validateStockValue(1.5), null);
});

test('inventory accepts zero and whole stock', () => {
  assert.equal(validateStockValue(0), 0);
  assert.equal(validateStockValue('12'), 12);
});

test('analytics revenue includes paid and fulfillment states only', () => {
  const start = new Date('2026-01-01T00:00:00Z');
  const end = new Date('2026-01-31T23:59:59Z');
  const filter = revenueFilter(start, end);
  assert.deepEqual(filter.status.$in, [
    ORDER_STATUS.PAID,
    ORDER_STATUS.PROCESSING,
    ORDER_STATUS.SHIPPED,
    ORDER_STATUS.DELIVERED,
  ]);
  assert.equal(filter.createdAt.$gte, start);
  assert.equal(filter.createdAt.$lte, end);
});
