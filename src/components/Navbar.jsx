import React, { useState } from "react";
import { ShoppingCart, User, LogOut, Package, Home, Menu, X} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ onNavigate, currentPage }) => {
  const { getCartCount } = useCart();
  const { user, logout } = useAuth();
  const cartCount = getCartCount();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    onNavigate("home");
  };

  const handleNavigation = (page) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">

        <div
          className="flex items-center gap-2 cursor-pointer hover:opacity-90 transition"
          onClick={() => handleNavigation("home")}
        >
          <Package className="w-8 h-8" />
          <h1 className="text-2xl font-bold">ShopHub</h1>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button
            onClick={() => handleNavigation("home")}
            className={`flex items-center gap-2 ${
              currentPage === "home" ? "text-yellow-300 font-bold" : ""
            } hover:text-yellow-300 transition`}
          >
            <Home className="w-5 h-5" />
            Home
          </button>

          <button
            onClick={() => handleNavigation("cart")}
            className={`relative flex items-center gap-2 ${
              currentPage === "cart" ? "text-yellow-300 font-bold" : ""
            } hover:text-yellow-300 transition`}
          >
            <ShoppingCart className="w-5 h-5" />
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <div className="flex items-center gap-4">
              <div className="bg-white/20 px-3 py-1 rounded-full flex items-center gap-2">
                <User className="w-4 h-4" />
                <span className="text-sm">Hi, {user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg flex items-center gap-2 transition"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => handleNavigation("login")}
              className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg flex items-center gap-2 transition"
            >
              <User className="w-4 h-4" /> Login
            </button>
          )}
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-blue-800/95 p-5 space-y-5 transition-all duration-300">
          <button
            onClick={() => handleNavigation("home")}
            className={`flex gap-3 p-3 rounded-lg hover:bg-white/10 transition ${
              currentPage === "home" ? "bg-white/20" : ""
            }`}
          >
            <Home /> Home
          </button>

          <button
            onClick={() => handleNavigation("cart")}
            className={`flex justify-between items-center p-3 rounded-lg hover:bg-white/10 transition ${
              currentPage === "cart" ? "bg-white/20" : ""
            }`}
          >
            <span className="flex gap-3">
              <ShoppingCart /> Cart
            </span>
            {cartCount > 0 && (
              <span className="bg-red-500 px-3 py-1 text-sm font-bold rounded-full">
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <>
              <div className="flex gap-3 p-3 rounded-lg bg-white/20">
                <User /> Hi, {user.name}
              </div>
              <button
                onClick={handleLogout}
                className="bg-red-600 w-full py-3 rounded-lg flex items-center justify-center gap-2"
              >
                <LogOut /> Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => handleNavigation("login")}
              className="bg-green-600 w-full py-3 rounded-lg flex items-center justify-center gap-2"
            >
              <User /> Login
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;