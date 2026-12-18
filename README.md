# MERN Shop: Frontend

Frontend application for the MERN e-commerce internship project (React.js, Vite, Tailwind CSS, React Router, Axios and Lucide React).

## Run locally

1. Install Node.js LTS and npm.
2. Ensure the backend server is running at `http://localhost:5000`.
3. Open a new terminal:

```bash
cd client
npm install
```

4. Create a `.env` file inside the `client` directory and configure the following:

```env
VITE_API_URL=http://localhost:5000/api
VITE_DEMO_MODE=false
```

5. Start the development server:

```bash
npm run dev
```

Open `http://localhost:5173` or the URL displayed in the terminal.

## Technology Stack

| Technology | Purpose |
| ---------- | ------- |
| React.js | Component-based user interface |
| Vite | Development server and production build |
| Tailwind CSS | Responsive styling |
| React Router | Client-side navigation and protected routes |
| Axios | REST API communication |
| Context API | Authentication and cart state management |
| Lucide React | UI icons |
| JavaScript (ES6+) | Application logic |

## Application Modes

| Environment Variable | Mode |
| -------------------- | ---- |
| VITE_DEMO_MODE=true | Simulated data for frontend development and testing |
| VITE_DEMO_MODE=false | Live backend API integration |

Restart the development server after modifying the `.env` file.

## Pages and Features

| Page | Functionality | Access |
| ---- | ------------- | ------ |
| Home | Product listing, search, category filtering and pagination | Anyone |
| Product Details | Product information, images, stock availability, ratings and reviews | Anyone |
| Login | User and admin authentication | Anyone |
| Register | New user registration and form validation | Anyone |
| Cart | Add, update and remove products, quantity management and price calculation | Logged in |
| Checkout | Shipping address, order summary and order placement | Logged in |
| Payment | Mock payment, countdown timer, failure handling and retry | Order owner |
| My Orders | Order history and purchase details | Logged in |
| Order Details | Order tracking, status and cancellation | Owner or admin |
| Admin Products | Create, update, delete products and manage inventory | Admin |
| Admin Orders | View, filter and update customer orders | Admin |

## Functional Requirements

- Product search by title or name.
- Category-based filtering and pagination.
- Product details, ratings and customer reviews.
- User registration and authentication.
- Shopping cart and quantity management.
- Checkout and shipping address validation.
- Simulated payment with retry and cancellation.
- Order history and status tracking.
- Limited-stock product handling.
- Role-based admin access.
- Product and inventory management.
- Customer order management.

## Performance and Usability

- Debounced product search to reduce unnecessary API requests.
- Pagination for efficient product rendering.
- Reusable React components.
- Responsive layouts for desktop and mobile devices.
- Loading indicators and error handling.
- Client-side form validation.
- Protected routes for authenticated users and administrators.
- Prevention of duplicate submissions during pending requests.

## Product Images

Product images are stored locally as static assets.

| Location | Purpose |
| -------- | ------- |
| public/shopnest-products/ | Product image storage |
| src/utils/productPhotos.js | Product-to-image mapping |
| src/utils/helpers.js | Image retrieval and utility functions |

The `getProductImage()` helper retrieves the corresponding product image for displaying across the application.

## Limited-Stock Handling

- Displays available product quantities.
- Restricts quantity selection based on available stock.
- Disables purchasing for out-of-stock products.
- Displays a 15-minute payment countdown.
- Handles payment failures, retries and order cancellations.
- Relies on backend inventory validation to prevent overselling.

## Frontend Testing

With both frontend and backend servers running:

1. Log in using the seeded customer account.
2. Search for a product and apply category filters.
3. Open product details and verify stock availability.
4. Add products to the cart and update quantities.
5. Proceed to checkout and enter shipping details.
6. Simulate payment failure and retry payment.
7. Verify the placed order in My Orders.
8. Log in using the admin account.
9. Verify product creation, editing and inventory management.
10. Update the order status and verify the changes from the customer account.

## Production Build

```bash
cd client
npm run build
npm run preview
```

The production-ready frontend files are generated inside the `dist/` directory.

## Frontend Scripts

| Command | Description |
| ------- | ----------- |
| npm install | Install dependencies |
| npm run dev | Start the development server |
| npm run build | Generate the production build |
| npm run preview | Preview the production build |
| npm run lint | Check code quality using ESLint |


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

## Advanced shopping API

| Method | URL | Purpose |
|---|---|---|
| GET, POST, DELETE | /api/wishlist[/\:productId] | Manage the logged-in user's wishlist |
| GET, POST | /api/recent[/\:productId] | Read or record recently viewed products |
| POST | /api/recent/sync | Synchronize guest recent-product IDs after login |
| POST | /api/coupons/validate | Validate a coupon against a server-calculated subtotal |
| GET, POST | /api/coupons | Admin coupon management |
| GET | /api/admin/analytics?period=daily\|weekly\|monthly\|30d&start=YYYY-MM-DD&end=YYYY-MM-DD | Admin sales analytics |
| GET | /api/admin/inventory?threshold=5 | Admin inventory overview |
| PUT | /api/admin/inventory/:id | Set product or variant stock |
| GET | /api/admin/customers?search=&page=&limit= | Admin customer list and summaries |

Product listings accept `search`, `category`, `sort`, `minPrice`, `maxPrice`, `rating`, `inStock`, `page`, and `limit`. Supported sort values are `priceAsc`, `priceDesc`, `newest`, `rating`, and `popularity`.

Products may include a `variants` array. Each variant has `sku`, optional `name`, `size`, `color`, optional `price`, and `stock`. Cart and order endpoints accept `variantSku`; server-side variant stock and price are authoritative.

Example coupon:

```text
Code: WELCOME10
10% off, minimum ₹500, maximum ₹2,000, one active seeded coupon
```

## Production security and deployment

Copy `server/.env.example` to `server/.env` for local development. Never commit `.env` or `.env.*` files. Backend-only variables include `MONGO_URI`, `JWT_SECRET`, `RAZORPAY_KEY_SECRET`, `CLIENT_URL`, and `NODE_ENV`. `RAZORPAY_KEY_ID` may be used by the backend and optionally exposed to Vite as `VITE_RAZORPAY_KEY_ID`; never place `RAZORPAY_KEY_SECRET` in a `VITE_*` variable.

Use an allowlisted comma-separated `CLIENT_URL` value in production, set `NODE_ENV=production`, and set `TRUST_PROXY=true` only when the backend is behind one trusted proxy or load balancer. MongoDB must use a restricted database user and IP/network allowlist. Razorpay mock payments are disabled in production.

The backend is an Express API, MongoDB/Mongoose data layer, and JWT-protected REST service. React/Vite is the SPA frontend. MongoDB Atlas transactions require replica-set/SRV support and a database user with the required permissions.

### Deployment checklist

- Rotate any credential that was ever committed or shared outside an approved environment.
- Configure production environment variables in the hosting provider, not in source.
- Set the frontend `VITE_API_URL` to the public backend URL, including `/api` only if the backend routes use that prefix.
- Configure the backend CORS allowlist to the exact frontend origin.
- Configure MongoDB Atlas network access and restricted database credentials.
- Configure Razorpay test/live keys and webhook or provider settings as required.
- Deploy and verify `GET /api/health`.
- Verify SPA fallback routing in Vercel using `client/vercel.json`.
- Inspect backend and frontend build/runtime logs for startup, CORS, database, and API errors.
- Confirm login, checkout, order status, admin authorization, and stock updates on production.
