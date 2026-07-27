
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useWishlist } from "../../context/WishlistContext";
import {
  FaHeart,
  FaShoppingCart,
  FaShoppingBag,
  FaBox,
  FaSignOutAlt,
  FaUser,
  FaSearch,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useLocation } from "react-router-dom";

import { MdDashboard } from "react-icons/md";

import { NavLink } from "react-router-dom";

import { useState, useEffect, useRef } from "react";
import { useCart } from "../../context/CartContext";

const Navbar = () => {
  const { cartItems } = useCart();
  const { wishlist } = useWishlist();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
const location = useLocation();
  const [showMenu, setShowMenu] =
  useState(false);
const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] =
  useState(false);

const menuRef = useRef();

  const cartCount = cartItems.reduce(
  (acc, item) => acc + item.quantity,
  0
);

  const logoutHandler = () => {
  logout();

  toast.success("Logged out successfully");

  navigate("/", {
    replace: true,
  });
};

  const searchHandler = (e) => {
  e.preventDefault();

  if (!search.trim()) return;

  navigate(
    `/shop?keyword=${encodeURIComponent(
      search.trim()
    )}`
  );
};

  useEffect(() => {
  const handler = (e) => {
    if (
      menuRef.current &&
      !menuRef.current.contains(e.target)
    ) {
      setShowMenu(false);
    }
  };

  document.addEventListener(
    "mousedown",
    handler
  );

  return () =>
    document.removeEventListener(
      "mousedown",
      handler
    );
}, []);

useEffect(() => {
  const timer = setTimeout(() => {
    const query = search.trim();

    if (!query) {
      if (location.pathname === "/shop") {
        navigate("/shop", {
          replace: true,
        });
      }
      return;
    }

    navigate(
      `/shop?keyword=${encodeURIComponent(query)}`,
      {
        replace: true,
      }
    );
  }, 500);

  return () => clearTimeout(timer);
}, [search]);

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto h-20 px-6 flex justify-between items-center">

  {/* Left */}
  <div className="flex items-center gap-4">

    <button
      onClick={() => setMobileMenu(true)}
      className="lg:hidden text-2xl"
    >
      <FaBars />
    </button>

    <Link
      to="/"
      className="flex items-center gap-3 group"
    >
      <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition">
        <FaShoppingBag className="text-xl" />
      </div>

      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">
          Cartify
        </h1>

        <p className="text-xs text-gray-500 -mt-1">
          Smart Shopping
        </p>
      </div>
    </Link>

  </div>

  {/* Mobile Cart */}
<div className="lg:hidden">
  {user ? (
    <Link
      to="/cart"
      className="relative"
    >
      <FaShoppingCart className="text-2xl" />

      {cartCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
          {cartCount}
        </span>
      )}
    </Link>
  ) : (
    <div className="flex gap-2">
      <Link
        to="/login"
        className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm"
      >
        Login
      </Link>

      <Link
        to="/register"
        className="border border-blue-600 text-blue-600 px-3 py-2 rounded-lg text-sm"
      >
        Register
      </Link>
    </div>
  )}
</div>

        {/* Center */}
          <div className="hidden lg:flex items-center gap-6">

  <NavLink
  to="/"
  onClick={() => setMobileMenu(false)}
  className={({ isActive }) =>
    `rounded-xl px-4 py-3 transition ${
      isActive
        ? "bg-blue-600 text-white font-semibold"
        : "hover:bg-gray-100"
    }`
  }
>
  Home
</NavLink>
  <NavLink
  to="/shop"
  onClick={() => setMobileMenu(false)}
  className={({ isActive }) =>
    `rounded-xl px-4 py-3 transition ${
      isActive
        ? "bg-blue-600 text-white font-semibold"
        : "hover:bg-gray-100"
    }`
  }
>
  Shop
</NavLink>

<form
  onSubmit={searchHandler}
  className="relative hidden lg:block w-96"
>
  <FaSearch
    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
  />

  <input
    type="text"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    placeholder="Search products..."
    className="w-full border rounded-full py-2.5 pl-11 pr-11 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  {search && (
    <button
      type="button"
      onClick={() => {
        setSearch("");
        navigate("/shop", {
          replace: true,
        });
      }}
      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 transition"
    >
      <FaTimes />
    </button>
  )}
</form>

{user && (
  <Link
    to="/cart"
    className="relative"
  >
    <FaShoppingCart className="text-2xl hover:text-blue-600 transition" />

    {cartCount > 0 && (
      <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
        {cartCount}
      </span>
    )}
  </Link>
)}

{user ? (
  <div
    className="relative"
    ref={menuRef}
  >
    <div
      onClick={() => setShowMenu(!showMenu)}
      className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center cursor-pointer font-bold text-lg shadow-md hover:bg-blue-700 transition"
    >
      {user.name?.charAt(0).toUpperCase()}
    </div>

    {showMenu && (
  <div className="absolute right-0 mt-4 w-72 bg-white rounded-2xl shadow-2xl border overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">

    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-white text-blue-600 flex items-center justify-center text-xl font-bold">
          {user?.name?.charAt(0).toUpperCase()}
        </div>

        <div>
          <h3 className="font-bold text-lg">
            {user?.name}
          </h3>

          <p className="text-sm text-blue-100">
            {user?.email}
          </p>
        </div>
      </div>
    </div>

    <NavLink
      to="/profile"
      onClick={() => setShowMenu(false)}
      className="flex items-center gap-3 px-5 py-3 hover:bg-blue-50 hover:text-blue-600 transition"
    >
      <FaUser />
      My Profile
    </NavLink>

    <NavLink
      to="/my-orders"
      onClick={() => setShowMenu(false)}
      className="flex items-center gap-3 px-5 py-3 hover:bg-blue-50 hover:text-blue-600 transition"
    >
      <FaBox />
      My Orders
    </NavLink>

    <NavLink
      to="/wishlist"
      onClick={() => setShowMenu(false)}
      className="flex items-center gap-3 px-5 py-3 hover:bg-blue-50 hover:text-blue-600 transition"
    >
      <FaHeart />
      Wishlist
    </NavLink>

    {user?.role === "admin" && (
      <NavLink
        to="/admin"
        onClick={() => setShowMenu(false)}
        className="flex items-center gap-3 px-5 py-3 hover:bg-blue-50 hover:text-blue-600 transition"
      >
        <MdDashboard />
        Dashboard
      </NavLink>
    )}

    <hr className="my-2" />

    <button
      onClick={() => {
        logoutHandler();
        setShowMenu(false);
      }}
      className="w-full flex items-center gap-3 px-5 py-3 text-red-600 hover:bg-red-50 transition"
    >
      <FaSignOutAlt />
      Logout
    </button>

  </div>
)}
  </div>
) : (
  <div className="flex gap-2">
      <Link
        to="/login"
        className="bg-blue-600 text-white px-4 py-3 rounded-lg text-sm"
      >
        Login
      </Link>

      <Link
        to="/register"
        className="border border-blue-600 text-blue-600 px-4 py-3 rounded-lg text-sm"
      >
        Register
      </Link>
    </div>
  
)}
</div>          
      </div>
      {mobileMenu && (
  <div className="fixed inset-0 bg-black/40 z-50">

    <div className="bg-white w-72 h-full shadow-xl p-6">

      <div className="flex justify-between items-center">

        <h2 className="text-2xl font-bold">
          Cartify
        </h2>

        <button
          onClick={() =>
            setMobileMenu(false)
          }
        >
          <FaTimes className="text-2xl" />
        </button>

      </div>

      <div className="mt-10 flex flex-col gap-6">

        <NavLink
          to="/"
          onClick={() =>
            setMobileMenu(false)
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/shop"
          onClick={() =>
            setMobileMenu(false)
          }
        >
          Shop
        </NavLink>

        {user && (
  <>
    <NavLink
      to="/profile"
      onClick={() => setMobileMenu(false)}
    >
      My Profile
    </NavLink>

    <NavLink
      to="/my-orders"
      onClick={() => setMobileMenu(false)}
    >
      My Orders
    </NavLink>

    <NavLink
      to="/wishlist"
      onClick={() => setMobileMenu(false)}
    >
      Wishlist
    </NavLink>

    {user.role === "admin" && (
      <NavLink
        to="/admin"
        onClick={() => setMobileMenu(false)}
      >
        Dashboard
      </NavLink>
    )}

    <button
      onClick={() => {
        logoutHandler();
        setMobileMenu(false);
      }}
      className="text-left text-red-600"
    >
      Logout
    </button>
  </>
)}

      </div>

    </div>

  </div>
)}
    </nav>
    
  );
};

export default Navbar;