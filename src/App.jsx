import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Search from "./pages/Search"; 

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="flex-grow">
        <Routes>
          {/*  Home page  */}
          <Route path="/" element={<Home />} />

          {/* Login page */}
          <Route path="/login" element={<Login />} />

          {/* Search page  */}
          <Route path="/search" element={<Search />} />

          {/* other routes */}
          <Route path="/products/:category" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />

          {/* 404 fallback */}
          <Route path="*" element={
            <div className="flex items-center justify-center min-h-[60vh] text-2xl text-gray-700">
              Page Not Found — <Link to="/" className="text-indigo-600 underline ml-2">Go to Home</Link>
            </div>
          } />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}