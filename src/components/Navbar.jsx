import { Link } from "react-router-dom";
import { FaShoppingCart, FaUser, FaSearch } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { cartItemCount } = useCart(); 
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery(""); 
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          {/* LOGO */}
          <Link
            to="/"
            className="text-2xl font-extrabold text-pink-600"
          >
            MyMart
          </Link>

          {/* SEARCH BAR */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 mx-10">
            <div className="relative w-full">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products, brands and more"
                className="w-full pl-12 pr-4 py-2 rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>
          </form>

          {/* MENU */}
          <div className="flex items-center gap-6 text-sm font-semibold">

            <Link to="/products/men" className="hover:text-pink-600">
              Men
            </Link>
            <Link to="/products/women" className="hover:text-pink-600">
              Women
            </Link>
            <Link to="/products/kids" className="hover:text-pink-600">
              Kids
            </Link>

            {/* LOGIN */}
            <Link to="/login" className="flex flex-col items-center">
              <FaUser className="text-xl" />
              <span>Login</span>
            </Link>

            {/* CART */}
            <Link to="/cart" className="relative flex flex-col items-center">
              <FaShoppingCart className="text-xl" />
              <span>Cart</span>
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cartItemCount}
                </span>
              )}
            </Link>

          </div>
        </div>
      </div>
    </nav>
  );
}