import {Search,Truck,ShoppingCart,UserRound} from "lucide-react";
import {Brand,Footer,CategoryBar} from "./components/Store";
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
import { ChevronDown, Heart, MapPin, Search, ShoppingCart, UserRound } from "lucide-react";
import { useEffect, useState } from "react";

import Home from "./pages/HomePage";
import Login from "./pages/LoginPage";
import Register from "./pages/RegisterPage";
import Product from "./pages/ProductPage";
import Cart from "./pages/CartPage";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import Orders from "./pages/Orders";
import TrackOrder from "./pages/TrackOrderPage";
import Wishlist from "./pages/WishlistPage";
import Account from "./pages/AccountPage";
import ForgotPassword from "./pages/ForgotPasswordPage";
import SearchSuggestions from "./components/SearchSuggestions";
import { NAV_GROUPS } from "./utils/catalog";

function Cube() {
  return (
    <span className="cube-scene" aria-hidden="true">
      <span className="cube">
        {["front", "back", "right", "left", "top", "bottom"].map((face) => (
          <i key={face} className={"cube-" + face} />
        ))}
      </span>
    </span>
  );
}

export default function App() {
  const { user, logout } = useAuth();
  const { items } = useCart();

  const location = useLocation();
  const navigate = useNavigate();
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchText, setSearchText] = useState(
    () => new URLSearchParams(location.search).get("search") || "",
  );

  useEffect(() => {
    setSearchText(new URLSearchParams(location.search).get("search") || "");
  }, [location.search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (location.pathname !== "/") return;
      const next = new URLSearchParams(location.search);
      if (searchText.trim()) next.set("search", searchText.trim());
      else next.delete("search");
      const nextUrl = `${location.pathname}${next.toString() ? `?${next}` : ""}`;
      const currentUrl = `${location.pathname}${location.search}`;
      if (nextUrl !== currentUrl) navigate(nextUrl, { replace: true });
    }, 180);
    return () => clearTimeout(timer);
  }, [searchText, location.pathname, location.search, navigate]);

  const protectedPage = (page) =>
    user ? (
      page
    ) : (
      <Navigate to="/login" state={{ from: location }} replace />
    );

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-primary">
        Skip to content
      </a>
      {preview && (
        <div className="text-center py-2 bg-amber-100 text-sm px-3">
          Preview · Sample products and simulated login. Use fictional
          details only.
        </div>
      )}

      <nav aria-label="Main navigation" className="nav-3d sticky top-0 z-40 text-white">
        <div className="mx-auto max-w-[1500px] px-3 py-3 sm:px-5 lg:px-8">
          <div className="flex items-center gap-3 lg:gap-5">
            <Link className="flex shrink-0 items-center gap-2.5 text-xl font-black tracking-tight sm:text-2xl" to="/" aria-label="ShopNest home">
              <Cube />
              <span>Shop<span className="text-gradient">Nest</span></span>
            </Link>

<<<<<<< HEAD
          {/* Logo */}
          <Link className="text-primary text-2xl tracking-tight" to="/"><Brand/></Link>

          {/* Search Bar */}
          <form
            role="search"
            className="order-last flex w-full flex-1 bg-slate-100 rounded-xl px-3 md:order-none md:min-w-48 md:w-auto"
            onSubmit={(e) => {
              e.preventDefault();
              const value = e.currentTarget.elements.search.value.trim();
              navigate(value ? "/?search=" + encodeURIComponent(value) : "/");
            }}
          >
            <Search size={18} className="self-center mr-2 text-slate-500"/>
            <input
              className="min-w-0 py-3 flex-1 outline-none"
              name="search"
              key={location.search}
              defaultValue={new URLSearchParams(location.search).get("search") || ""}
              placeholder="Search for products, brands and more"
              aria-label="Search for products, brands and more"
            />

            <button
              type="submit"
              className="ms-primary my-1"
            >
              Search
            </button>
          </form><Link className="flex items-center gap-2" to="/track-order"><Truck size={18}/>Track Order</Link>

          {/* Authentication and Orders */}
          {user ? (
            <>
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
                <UserRound size={17} className="inline"/> Login /
              </Link>
=======
            <div className="hidden items-center gap-1 text-xs leading-tight text-slate-200 md:flex">
              <MapPin size={18} className="text-violet-300" />
              <div>
                <span className="block text-slate-300">Deliver to</span>
                <strong className="text-sm text-white">India</strong>
              </div>
            </div>

            <div className="relative min-w-0 flex-1">
            <form
              role="search"
              className="nav-search flex min-w-0 flex-1 overflow-hidden rounded-2xl ring-2 ring-transparent transition focus-within:ring-violet-300"
              onSubmit={(e) => {
                e.preventDefault();
                const value = e.currentTarget.elements.search.value.trim();
                setSearchFocused(false);
                navigate(value ? "/?search=" + encodeURIComponent(value) : "/");
              }}
            >
              <input
                className="min-w-0 flex-1 px-4 py-2.5 text-sm text-slate-900 outline-none"
                name="search"
                value={searchText}
                onChange={(event) => { setSearchText(event.target.value); setSearchFocused(true); }}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                onKeyDown={(event) => { if (event.key === "Escape") setSearchFocused(false); }}
                autoComplete="off"
                placeholder="Search ShopNest"
                aria-label="Search products"
              />
              <button type="submit" aria-label="Search" className="m-1 flex w-11 shrink-0 items-center justify-center rounded-xl text-white transition hover:brightness-110">
                <Search size={20} />
              </button>
            </form>
            <SearchSuggestions query={searchText} open={searchFocused} onPick={() => setSearchFocused(false)} />
            </div>
>>>>>>> 33df7a3 (final commit)

            {user && (
              <Link to="/account" className="hidden items-center gap-2 leading-tight lg:flex">
                <UserRound size={22} className="text-violet-300" />
                <span>
                  <span className="block text-xs text-slate-300">Hello, {user.name?.split(" ")[0] || "there"}</span>
                  <strong className="text-sm">Account</strong>
                </span>
              </Link>
            )}
            {user ? (
              <Link to="/orders" className="hidden leading-tight md:block">
                <span className="block text-xs text-slate-300">Returns</span>
                <strong className="text-sm whitespace-nowrap">&amp; Orders</strong>
              </Link>
            ) : (
              <Link to="/login" className="hidden leading-tight md:block">
                <span className="block text-xs text-slate-300">Hello, sign in</span>
                <strong className="flex items-center text-sm">Account <ChevronDown size={13} /></strong>
              </Link>
            )}

<<<<<<< HEAD
          {/* Shopping Cart */}
          <Link
            className="cart-link"
            to="/cart"
          >
            <ShoppingCart className="inline mr-2" size={18}/>Cart <b>{items.reduce((sum, item) => sum + item.quantity, 0)}</b>
          </Link>
        </div>
      </nav>
      <CategoryBar/>
      {user?.isAdmin === true && <div className="bg-slate-900 text-white"><div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap gap-5 text-sm"><strong>Admin</strong><Link to="/admin/dashboard">Dashboard</Link><Link to="/admin/inventory">Inventory</Link><Link to="/admin/products">Products</Link><Link to="/admin/orders">Orders</Link><Link to="/admin/customers">Customers</Link></div></div>}

      {/* Application Routes */}
      <div id="main-content" tabIndex={-1}>
=======
            {user && (
              <Link to="/wishlist" aria-label="Wishlist" className="hidden rounded-lg p-2 transition hover:bg-white/10 sm:block">
                <Heart size={21} />
              </Link>
            )}

            <Link className="relative flex shrink-0 items-center gap-1 rounded-lg px-1 py-1 transition hover:bg-white/10" to="/cart">
              <ShoppingCart size={29} />
              <span className="cart-badge absolute left-4 top-[-5px] flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs font-bold">
                {items.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
              <span className="hidden text-sm font-bold sm:inline">Cart</span>
            </Link>
          </div>

          <div className="mt-3 flex items-center gap-1 overflow-x-auto text-xs font-semibold hide-scrollbar sm:text-sm">
            <Link to="/" className="nav-link shrink-0">Home</Link>
            {NAV_GROUPS.map((g) => (
              <Link key={g.category} to={`/?category=${encodeURIComponent(g.category)}`} className="nav-link shrink-0">{g.label}</Link>
            ))}
            <Link to="/?tag=New&sort=newest" className="nav-link shrink-0 text-accent">New</Link>
            <Link to="/track-order" className="nav-link shrink-0">Track Order</Link>
            {user && <button type="button" onClick={logout} className="nav-link shrink-0">Log out</button>}
          </div>
        </div>
      </nav>
      {user?.isAdmin === true && <div className="bg-linear-to-r from-violet-950 via-purple-900 to-fuchsia-900 text-white shadow-lg"><div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap gap-5 text-sm"><strong>Admin</strong><Link to="/admin/dashboard">Dashboard</Link><Link to="/admin/inventory">Inventory</Link><Link to="/admin/products">Products</Link><Link to="/admin/orders">Orders</Link><Link to="/admin/customers">Customers</Link></div></div>} 

      <main id="main-content">
>>>>>>> 33df7a3 (final commit)
      <Routes>
        <Route path="/track" element={<Navigate to="/track-order" replace/>}/>
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace/>}/>
        <Route path="/admin/dashboard" element={<Admin key="dashboard" section="dashboard"/>}/>
        <Route path="/admin/inventory" element={<Admin key="inventory" section="inventory"/>}/>
        <Route path="/admin/customers" element={<Admin key="customers" section="customers"/>}/>
        <Route path="/admin/products" element={<Admin key="products" section="products"/>}/>
        <Route path="/admin/orders" element={<Admin key="orders" section="orders"/>}/>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/account" element={protectedPage(<Account />)} />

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

        <Route
          path="/cart"
          element={protectedPage(<Cart />)}
        />

        <Route
          path="/checkout"
          element={protectedPage(<Checkout />)}
        />

        <Route
          path="/pay/:id"
          element={protectedPage(
            <Payment key={location.pathname} />
          )}
        />

        <Route
          path="/orders"
          element={protectedPage(
            <Orders key="history" />
          )}
        />

        <Route
          path="/orders/:id"
          element={protectedPage(
            <Orders key={location.pathname} />
          )}
        />
        <Route
          path="/wishlist"
          element={protectedPage(<Wishlist />)}
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
<<<<<<< HEAD
      </div>
      <Footer/>
=======
      </main>
      <footer className="footer-3d mt-16 text-violet-200">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-3 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <strong className="flex items-center gap-2.5 text-lg text-white"><Cube /><span>Shop<span className="text-gradient">Nest</span></span></strong>
            <p className="mt-1">India's trusted marketplace for everyday shopping.</p>
          </div>
          <div className="flex flex-wrap gap-5">
            <Link to="/track-order" className="nav-link">Track order</Link>
            <Link to="/orders" className="nav-link">My orders</Link>
            <Link to="/wishlist" className="nav-link">Wishlist</Link>
          </div>
        </div>
      </footer>
>>>>>>> 33df7a3 (final commit)
    </>
  );
}