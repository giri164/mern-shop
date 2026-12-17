const test = require('node:test');
const assert = require('node:assert/strict');
const jwt = require('jsonwebtoken');
const request = require('supertest');
const { app } = require('../server');

test('JWT helper token expires and contains only a user id claim', () => {
  process.env.JWT_SECRET = 'test-secret-with-sufficient-length';
  const generateToken = require('../utils/generateToken');
  const token = generateToken('507f1f77bcf86cd799439011');
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  assert.equal(decoded.id, '507f1f77bcf86cd799439011');
  assert.equal(typeof decoded.exp, 'number');
  assert.equal(decoded.password, undefined);
});

test('health endpoint is public', async () => {
  const response = await request(app).get('/api/health');
  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { status: 'ok' });
});

test('cart endpoint rejects unauthenticated access', async () => {
  const response = await request(app).get('/api/cart');
  assert.equal(response.status, 401);
});

test('admin analytics endpoint rejects unauthenticated access', async () => {
  const response = await request(app).get('/api/admin/analytics');
  assert.equal(response.status, 401);
});

test('malformed JSON is reported as a bad request', async () => {
  const response = await request(app)
    .post('/api/auth/login')
    .set('Content-Type', 'application/json')
    .send('{"email":');
  assert.equal(response.status, 400);
  assert.equal(response.body.message, 'Invalid JSON request body');
});
