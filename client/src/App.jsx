import Admin from "./pages/admin/Admin";
import {
  Link,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useCart } from "./context/CartContext";
import { useAuth } from "./context/AuthContext";
import { preview } from "./api/axios";

import Home from "./pages/HomePage";
import Login from "./pages/LoginPage";
import Register from "./pages/RegisterPage";
import Product from "./pages/ProductPage";
import Cart from "./pages/CartPage";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import Orders from "./pages/Orders";
import TrackOrder from "./pages/TrackOrderPage";

export default function App() {
  const { user, logout } = useAuth();
  const { items } = useCart();

  const location = useLocation();
  const navigate = useNavigate();

  // Restrict access to authenticated users
  const protectedPage = (page) =>
    user ? (
      page
    ) : (
      <Navigate to="/login" state={{ from: location }} replace />
    );

  return (
    <>
      {/* Demo Mode Banner */}
      {preview && (
        <div className="text-center py-2 bg-amber-100 text-sm px-3">
          Preview · Sample products and simulated login. Use fictional
          details only.
        </div>
      )}

      {/* Navigation Bar */}
      <nav className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-4 flex flex-wrap gap-4 items-center text-sm font-semibold">

          {/* Logo */}
          <Link className="text-primary text-2xl tracking-tight" to="/">
            ShopNest
          </Link>

          {/* Search Bar */}
          <form
            className="flex flex-1 min-w-48 bg-slate-100 rounded-xl px-4"
            onSubmit={(e) => {
              e.preventDefault();

              const search =
                e.currentTarget.elements.search.value.trim();

              navigate("/?search=" + encodeURIComponent(search));
            }}
          >
            <input
              className="py-3 flex-1 outline-none"
              name="search"
              placeholder="Find a product"
              aria-label="Find a product"
            />

            <button
              type="submit"
              className="text-primary"
            >
              Search
            </button>
          </form>

          {/* Authentication and Orders */}
          {user ? (
            <>
              <Link
                to="/track-order"
                className="hover:text-primary transition"
              >
                Track Order
              </Link>

              <Link
                to="/orders"
                className="hover:text-primary transition"
              >
                My Orders
              </Link>

              <button
                onClick={logout}
                className="hover:text-danger transition"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hover:text-primary transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="hover:text-primary transition"
              >
                Register
              </Link>
            </>
          )}

          {/* Shopping Cart */}
          <Link
            className="bg-primary px-4 py-2 text-white rounded-xl hover:bg-primary-dark transition"
            to="/cart"
          >
            Cart ({items.reduce((sum, item) => sum + item.quantity, 0)})
          </Link>
        </div>
      </nav>
      {user?.isAdmin === true && <div className="bg-slate-900 text-white"><div className="max-w-7xl mx-auto px-4 py-3 flex gap-5 text-sm"><strong>Admin</strong><Link to="/admin/products">Products</Link><Link to="/admin/orders">Orders</Link></div></div>} 

      {/* Application Routes */}
      <Routes>
        <Route path="/admin/products" element={<Admin key="products" section="products"/>}/>
        <Route path="/admin/orders" element={<Admin key="orders" section="orders"/>}/>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/track-order"
          element={<TrackOrder key={location.pathname} />}
        />

        <Route
          path="/track-order/:id"
          element={<TrackOrder key={location.pathname} />}
        />

        <Route
          path="/product/:id"
          element={<Product key={location.pathname} />}
        />

        {/* Cart Page */}
        <Route
          path="/cart"
          element={protectedPage(<Cart />)}
        />

        {/* Checkout Page */}
        <Route
          path="/checkout"
          element={protectedPage(<Checkout />)}
        />

        {/* Payment Page */}
        <Route
          path="/pay/:id"
          element={protectedPage(
            <Payment key={location.pathname} />
          )}
        />

        {/* My Orders Page */}
        <Route
          path="/orders"
          element={protectedPage(
            <Orders key="history" />
          )}
        />

        {/* Individual Order Details */}
        <Route
          path="/orders/:id"
          element={protectedPage(
            <Orders key={location.pathname} />
          )}
        />

        {/* Unknown Routes */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </>
  );
}