# MERN Shop: Backend

Backend API for the MERN e-commerce internship project (Node.js, Express 5, MongoDB Atlas).

## Run locally

1. Install Node.js 18 or newer.
2. Create a free MongoDB **Atlas** cluster (transactions need Atlas, not a local MongoDB).
3. In a terminal:

```
cd server
npm install
cp .env.example .env      # then fill in MONGO_URI and JWT_SECRET
npm run seed              # sample products, users and reviews (deletes existing data!)
npm run dev               # http://localhost:5000/api/health
```

## Test accounts (created by the seed)

- Admin: admin@shop.com / admin123
- User: user@shop.com / user123

## Stock race test (limited-stock requirement)

With the server running, in a second terminal:

```
npm run seed
npm run race-test -- <_id of "Stride Limited Edition Sneakers">
```

5 users try to buy the last pair at once. Exactly 1 should succeed and stock should end at 0.

## API

| Method | URL | Who |
|---|---|---|
| GET | /api/health | anyone |
| POST | /api/auth/register, /api/auth/login | anyone |
| GET | /api/auth/me | logged in |
| GET | /api/products?search=&category=&page=&limit= | anyone |
| GET | /api/products/categories | anyone |
| GET | /api/products/:id | anyone |
| GET | /api/products/:id/reviews?page= | anyone |
| POST | /api/products/:id/reviews | logged in, bought it |
| GET, POST, DELETE | /api/cart | logged in |
| PUT, DELETE | /api/cart/:productId | logged in |
| POST | /api/orders | logged in (checkout) |
| POST | /api/orders/:id/pay | owner (mock payment) |
| POST | /api/orders/:id/cancel | owner or admin |
| GET | /api/orders/my | logged in |
| GET | /api/orders/:id | owner or admin |
| POST, PUT, DELETE | /api/products, /api/products/:id | admin |
| GET | /api/orders?status=&page= | admin |
| PUT | /api/orders/:id/status | admin |

See BACKEND_GUIDE.md for the full explanation of every file and the design decisions.
