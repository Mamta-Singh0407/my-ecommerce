import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* ABOUT */}
        <div>
          <h3 className="font-bold text-lg mb-4">ONLINE SHOPPING</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/products/mens-shirts">Men</Link></li>
            <li><Link to="/products/womens-dresses">Women</Link></li>
            <li><Link to="/products/kids">Kids</Link></li>
            <li><Link to="/products/beauty">Beauty</Link></li>
            <li><Link to="/products/mens-shoes">Shoes</Link></li>
          </ul>
        </div>

        {/* CUSTOMER POLICIES */}
        <div>
          <h3 className="font-bold text-lg mb-4">CUSTOMER POLICIES</h3>
          <ul className="space-y-2 text-sm">
            <li>Contact Us</li>
            <li>FAQ</li>
            <li>T&C</li>
            <li>Terms Of Use</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* EXPERIENCE */}
        <div>
          <h3 className="font-bold text-lg mb-4">EXPERIENCE MYMART APP</h3>
          <p className="text-sm mb-4">
            Download our app for best experience
          </p>
          <div className="flex gap-3">
            <div className="bg-black text-white px-4 py-2 rounded text-xs">
              Google Play
            </div>
            <div className="bg-black text-white px-4 py-2 rounded text-xs">
              App Store
            </div>
          </div>
        </div>

        {/* SOCIAL */}
        <div>
          <h3 className="font-bold text-lg mb-4">KEEP IN TOUCH</h3>
          <div className="flex gap-4 text-xl">
            <span>📘</span>
            <span>📸</span>
            <span>🐦</span>
            <span>▶️</span>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t text-center py-4 text-sm text-gray-500">
        © 2026 MyMart. All rights reserved.
      </div>
    </footer>
  );
}
